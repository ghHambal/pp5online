import { extractZeroWasteScores } from './score-source.js'

const origin = 'https://zerowaste.azizstan.net'
const knownTermId = '01a18051-ecaf-7a1f-9663-c3736a25333e'
const resources = ['students', 'classes']
const pathPattern = /^\/api\/v1\/pp5\/terms\/([\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12})\/(students|classes)\/?$/i
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
}
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers })
const authOptions = { persistSession: false, autoRefreshToken: false }

export function normalizeZeroWasteEndpoints(input) {
  const endpoints = {}
  let termId
  for (const resource of resources) {
    const label = resource === 'students' ? 'รายนักเรียน' : 'รายห้อง'
    let url
    try {
      if (typeof input?.[resource] !== 'string') throw new Error()
      url = new URL(input[resource].trim())
    } catch {
      throw new Error(`กรุณากรอก URL API ${label}`)
    }
    const match = url.pathname.match(pathPattern)
    if (url.origin !== origin || url.username || url.password || !match || match[2] !== resource) {
      throw new Error(`URL ${label} ต้องเป็น API ${label} ของ zerowaste.azizstan.net`)
    }
    const id = match[1].toLowerCase()
    if (termId && termId !== id) throw new Error('ลิงก์รายนักเรียนและรายห้องต้องใช้รหัสภาคเรียน ZeroWaste เดียวกัน')
    termId = id
    endpoints[resource] = `${origin}/api/v1/pp5/terms/${id}/${resource}?format=json`
  }
  return endpoints
}

// Send a small outline of the response so the score and student identifiers can be mapped.
// Never include response values or use the payload to write scores during this check.
function describeShape(value, depth = 0) {
  if (value === null) return 'null'
  if (Array.isArray(value)) {
    return { type: 'array', count: value.length, ...(depth < 3 && value.length ? { items: describeShape(value[0], depth + 1) } : {}) }
  }
  if (typeof value !== 'object') return typeof value
  if (depth >= 3) return 'object'
  const keys = Object.keys(value).filter(key => /^[A-Za-z][A-Za-z0-9_]{0,49}$/.test(key)).slice(0, 25)
  return Object.fromEntries(keys.map(key => [key, describeShape(value[key], depth + 1)]))
}

async function fetchResource(resource, endpoint, token, fetchImpl) {
  const url = new URL(endpoint)
  url.searchParams.set('token', token)
  let response
  try {
    response = await fetchImpl(url, {
      headers: { Accept: 'application/json' },
      redirect: 'manual',
      signal: AbortSignal.timeout(12000),
    })
  } catch (error) {
    const reason = ['TimeoutError', 'AbortError'].includes(error?.name) ? 'timeout' : 'network_error'
    return { resource, ok: false, reason }
  }
  const httpStatus = response.status
  if (!response.ok) {
    await response.body?.cancel().catch(() => {})
    return { resource, ok: false, httpStatus, reason: 'http_error' }
  }
  try {
    const data = await response.json()
    if (!data || typeof data !== 'object' || data.error || data.success === false) {
      return { resource, ok: false, httpStatus, reason: 'invalid_response' }
    }
    return { resource, ok: true, httpStatus, data }
  } catch {
    return { resource, ok: false, httpStatus, reason: 'invalid_response' }
  }
}

export function createZeroWasteHandler({ createClient, env, fetchImpl = fetch }) {
  return async request => {
    if (request.method === 'OPTIONS') return new Response(null, { headers })
    if (request.method !== 'POST') return reply({ error: 'รองรับคำขอ POST เท่านั้น' }, 405)
    try {
      const userToken = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1]
      if (!userToken) return reply({ error: 'กรุณาเข้าสู่ระบบอีกครั้ง' }, 401)
      const caller = createClient(env.url, env.anonKey, { auth: authOptions })
      const { data: authData, error: authError } = await caller.auth.getUser(userToken)
      const user = authData?.user
      if (authError || !user) return reply({ error: 'กรุณาเข้าสู่ระบบอีกครั้ง' }, 401)

      const admin = createClient(env.url, env.serviceKey, { auth: authOptions })
      const { data: profile, error: profileError } = await admin.from('profiles')
        .select('role,is_also_admin').eq('id', user.id).maybeSingle()
      if (profileError) return reply({ error: 'ตรวจสิทธิ์ผู้ดูแลระบบไม่สำเร็จ' }, 503)
      if (profile?.role !== 'admin' && profile?.is_also_admin !== true) {
        return reply({ error: 'เฉพาะผู้ดูแลระบบที่ตั้งค่าและตรวจการเชื่อมต่อ ZeroWaste ได้' }, 403)
      }

      const body = await request.json().catch(() => null)
      const operation = body?.operation ?? 'check'
      if (!body || typeof body !== 'object' || Array.isArray(body) || !['load', 'save', 'check', 'preview', 'import'].includes(operation)) {
        return reply({ error: 'คำขอจัดการ ZeroWaste ไม่ถูกต้อง' }, 400)
      }
      const { data: configRows, error: configError } = await admin.from('system_config')
        .select('key,value').in('key', ['academicYear', 'semester'])
      if (configError) return reply({ error: 'โหลดภาคเรียนปัจจุบันไม่สำเร็จ' }, 503)
      const config = Object.fromEntries((configRows ?? []).map(row => [row.key, String(row.value)]))
      const { academicYear, semester } = config
      if (!/^\d{4}$/.test(academicYear) || !['1', '2'].includes(semester)) {
        return reply({ error: 'ไม่พบภาคเรียนปัจจุบันในระบบ' }, 503)
      }
      if ((operation !== 'check' || body.term) &&
          (String(body.term?.year) !== academicYear || String(body.term?.semester) !== semester)) {
        return reply({ error: 'ภาคเรียนเปลี่ยนแล้ว กรุณาเปิดแท็บความสะอาดใหม่' }, 409)
      }
      const key = `zeroWasteEndpoints:${academicYear}:${semester}`

      const { data: setting, error: settingError } = await admin.from('system_config').select('value').eq('key', key).maybeSingle()
      if (settingError) return reply({ error: 'โหลดลิงก์ ZeroWaste ไม่สำเร็จ' }, 503)
      let endpoints = null
      let source = 'classes'
      if (setting) {
        try {
          const stored = JSON.parse(setting.value)
          source = stored.source === 'students' ? 'students' : 'classes'
          endpoints = normalizeZeroWasteEndpoints(stored)
        } catch {
          if (operation !== 'save') return reply({ error: 'ลิงก์ที่บันทึกไว้ไม่ถูกต้อง กรุณาบันทึกลิงก์ใหม่' }, 409)
        }
      } else if (academicYear === '2569' && semester === '2') {
        endpoints = Object.fromEntries(resources.map(resource => [resource, `${origin}/api/v1/pp5/terms/${knownTermId}/${resource}?format=json`]))
      }
      if (operation === 'save') {
        if (body.source != null && !resources.includes(body.source)) return reply({ error: 'แหล่งคะแนนไม่ถูกต้อง' }, 400)
        source = body.source ?? source
        try { endpoints = normalizeZeroWasteEndpoints(body.endpoints) }
        catch (error) { return reply({ error: error.message }, 400) }
        const { error } = await admin.from('system_config').upsert({
          key, value: JSON.stringify({ ...endpoints, source }), updated_at: new Date().toISOString(),
        }, { onConflict: 'key' })
        if (error) return reply({ error: 'บันทึกการตั้งค่า ZeroWaste ไม่สำเร็จ' }, 503)
        return reply({ endpoints, source, saved: true })
      }
      if (operation === 'load') return reply({ endpoints, source, saved: Boolean(setting) })
      if (!endpoints) return reply({ error: 'กรุณาบันทึกลิงก์ ZeroWaste ของภาคเรียนนี้ก่อนตรวจการเชื่อมต่อ' }, 409)
      const token = env.zeroWasteToken?.trim()
      if (!token) return reply({ error: 'ยังไม่พบ Secret ZEROWASTE_API_TOKEN ใน Supabase' }, 503)

      if (operation === 'check') {
        const checks = await Promise.all(resources.map(async resource => {
          const { data, ...check } = await fetchResource(resource, endpoints[resource], token, fetchImpl)
          return check.ok ? { ...check, shape: describeShape(data) } : check
        }))
        return reply({ checks })
      }

      const scoreSet = body.scoreSet
      if (typeof scoreSet !== 'string' || !/^(term|latest|round:[1-9][0-9]*)$/.test(scoreSet)) {
        return reply({ error: 'กรุณาเลือกชุดคะแนนที่ต้องการใช้' }, 400)
      }
      if (operation === 'import' && (typeof body.preview !== 'string' || !/^[a-f0-9]{32}$/.test(body.preview))) {
        return reply({ error: 'กรุณาตรวจตัวอย่างก่อนยืนยันนำเข้า' }, 400)
      }
      const upstream = await fetchResource(source, endpoints[source], token, fetchImpl)
      if (!upstream.ok) {
        return reply({ error: upstream.httpStatus ? `อ่านคะแนนจาก ZeroWaste ไม่สำเร็จ (HTTP ${upstream.httpStatus})` : 'เชื่อมต่อ ZeroWaste ไม่สำเร็จ' }, 502)
      }
      let extracted
      try { extracted = extractZeroWasteScores(upstream.data, source, scoreSet, { year: academicYear, semester }) }
      catch (error) { return reply({ error: error.message }, 422) }
      const { scores, ...summary } = extracted
      if (!scores.length) {
        if (operation === 'import') return reply({ error: 'ไม่พบคะแนนจากชุดที่ตรวจไว้ กรุณาตรวจตัวอย่างอีกครั้ง' }, 409)
        return reply({ source, ...summary, rows: [], added: 0, replaced: 0, unchanged: 0, skipped: 0, unmatched: 0, blocked: 0 })
      }
      const { data, error } = await admin.rpc('import_zerowaste_cleanliness', {
        p_actor: user.id, p_year: Number(academicYear), p_semester: Number(semester), p_source: source,
        p_period: extracted.period, p_source_max: extracted.sourceMax, p_scores: scores,
        p_overwrite: body.overwrite === true, p_expected_preview: operation === 'import' ? body.preview : null,
      })
      if (error) return reply({ error: ['40001', 'P0001'].includes(error.code) ? error.message : 'ตรวจหรือบันทึกคะแนนความสะอาดไม่สำเร็จ' }, error.code === '40001' ? 409 : 422)
      return reply({ source, ...summary, ...data })
    } catch {
      return reply({ error: 'ตรวจการเชื่อมต่อ ZeroWaste ไม่สำเร็จ กรุณาลองใหม่' }, 503)
    }
  }
}
