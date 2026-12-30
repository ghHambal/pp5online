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
const DEFAULT_AUTO_SYNC = { enabled: true, day_of_week: 0, hour_th: 21, score_set: 'latest', overwrite: true }

function safeEqual(a, b) {
  const sa = String(a ?? '')
  const sb = String(b ?? '')
  const len = Math.max(sa.length, sb.length)
  let diff = sa.length ^ sb.length
  for (let i = 0; i < len; i++) diff |= (sa.charCodeAt(i) || 0) ^ (sb.charCodeAt(i) || 0)
  return diff === 0
}

function normalizeAutoSyncConfig(raw) {
  let obj = raw
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { obj = {} }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) obj = {}
  const day = Number(obj.day_of_week)
  const hour = Number(obj.hour_th)
  return {
    enabled: obj.enabled !== false,
    day_of_week: Number.isInteger(day) && day >= 0 && day <= 6 ? day : DEFAULT_AUTO_SYNC.day_of_week,
    hour_th: Number.isInteger(hour) && hour >= 0 && hour <= 23 ? hour : DEFAULT_AUTO_SYNC.hour_th,
    score_set: obj.score_set === 'term' ? 'term' : 'latest',
    overwrite: obj.overwrite !== false,
    updated_by: typeof obj.updated_by === 'string' ? obj.updated_by : null,
    updated_at: typeof obj.updated_at === 'string' ? obj.updated_at : null,
  }
}

function parseJsonSafe(raw) {
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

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
      const body = await request.json().catch(() => null)
      const operation = body?.operation ?? 'check'
      const allowedOps = ['load', 'save', 'check', 'preview', 'import', 'save_auto_sync', 'run_auto_sync', 'cron_sync']
      if (!body || typeof body !== 'object' || Array.isArray(body) || !allowedOps.includes(operation)) {
        return reply({ error: 'คำขอจัดการ ZeroWaste ไม่ถูกต้อง' }, 400)
      }

      const admin = createClient(env.url, env.serviceKey, { auth: authOptions })
      let user = null
      const isCron = operation === 'cron_sync'
      if (isCron) {
        const expected = String(env.cronSecret ?? '').trim()
        const provided = request.headers.get('x-cron-secret') || ''
        if (!expected || !safeEqual(provided, expected)) {
          return reply({ error: 'ไม่ได้รับอนุญาต' }, 401)
        }
      } else {
        const userToken = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1]
        if (!userToken) return reply({ error: 'กรุณาเข้าสู่ระบบอีกครั้ง' }, 401)
        const caller = createClient(env.url, env.anonKey, { auth: authOptions })
        const { data: authData, error: authError } = await caller.auth.getUser(userToken)
        user = authData?.user
        if (authError || !user) return reply({ error: 'กรุณาเข้าสู่ระบบอีกครั้ง' }, 401)

        const { data: profile, error: profileError } = await admin.from('profiles')
          .select('role,is_also_admin').eq('id', user.id).maybeSingle()
        if (profileError) return reply({ error: 'ตรวจสิทธิ์ผู้ดูแลระบบไม่สำเร็จ' }, 503)
        if (profile?.role !== 'admin' && profile?.is_also_admin !== true) {
          return reply({ error: 'เฉพาะผู้ดูแลระบบที่ตั้งค่าและตรวจการเชื่อมต่อ ZeroWaste ได้' }, 403)
        }
      }

      const { data: configRows, error: configError } = await admin.from('system_config')
        .select('key,value').in('key', ['academicYear', 'semester', 'zeroWasteAutoSync', 'zeroWasteAutoSyncLastRun'])
      if (configError) return reply({ error: 'โหลดภาคเรียนปัจจุบันไม่สำเร็จ' }, 503)
      const config = Object.fromEntries((configRows ?? []).map(row => [row.key, String(row.value)]))
      const { academicYear, semester } = config
      if (!/^\d{4}$/.test(academicYear) || !['1', '2'].includes(semester)) {
        return reply({ error: 'ไม่พบภาคเรียนปัจจุบันในระบบ' }, 503)
      }
      if (!isCron && (operation !== 'check' || body.term) &&
          (String(body.term?.year) !== academicYear || String(body.term?.semester) !== semester)) {
        return reply({ error: 'ภาคเรียนเปลี่ยนแล้ว กรุณาเปิดแท็บความสะอาดใหม่' }, 409)
      }
      const autoSync = normalizeAutoSyncConfig(config.zeroWasteAutoSync)
      const lastRun = parseJsonSafe(config.zeroWasteAutoSyncLastRun)

      const saveLastRun = async entry => {
        const payload = { ...entry, ran_at: new Date().toISOString(), year: Number(academicYear), semester: Number(semester) }
        await admin.from('system_config').upsert({
          key: 'zeroWasteAutoSyncLastRun', value: JSON.stringify(payload), updated_at: payload.ran_at,
        }, { onConflict: 'key' })
        return payload
      }

      if (operation === 'save_auto_sync') {
        const day = Number(body.day_of_week)
        const hour = Number(body.hour_th)
        if (typeof body.enabled !== 'boolean' || !Number.isInteger(day) || day < 0 || day > 6
            || !Number.isInteger(hour) || hour < 0 || hour > 23
            || !['latest', 'term'].includes(body.score_set) || typeof body.overwrite !== 'boolean') {
          return reply({ error: 'ค่าตารางซิงก์อัตโนมัติไม่ถูกต้อง' }, 400)
        }
        const next = {
          enabled: body.enabled,
          day_of_week: day,
          hour_th: hour,
          score_set: body.score_set,
          overwrite: body.overwrite,
          updated_by: user.id,
          updated_at: new Date().toISOString(),
        }
        const { error } = await admin.from('system_config').upsert({
          key: 'zeroWasteAutoSync', value: JSON.stringify(next), updated_at: next.updated_at,
        }, { onConflict: 'key' })
        if (error) return reply({ error: 'บันทึกการตั้งค่าซิงก์อัตโนมัติไม่สำเร็จ' }, 503)
        return reply({ autoSync: next, lastRun, saved: true })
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
        return reply({ endpoints, source, autoSync, lastRun, saved: true })
      }
      if (operation === 'load') return reply({ endpoints, source, autoSync, lastRun, saved: Boolean(setting) })
      if (!endpoints) {
        if (isCron) {
          const lr = await saveLastRun({ status: 'error', trigger: 'cron', source, message: 'ยังไม่ได้บันทึกลิงก์ ZeroWaste ของภาคเรียนนี้' })
          return reply({ ok: false, lastRun: lr }, 200)
        }
        return reply({ error: 'กรุณาบันทึกลิงก์ ZeroWaste ของภาคเรียนนี้ก่อนตรวจการเชื่อมต่อ' }, 409)
      }
      const token = env.zeroWasteToken?.trim()
      if (!token) {
        if (isCron) {
          const lr = await saveLastRun({ status: 'error', trigger: 'cron', source, message: 'ยังไม่พบ Secret ZEROWASTE_API_TOKEN' })
          return reply({ ok: false, lastRun: lr }, 200)
        }
        return reply({ error: 'ยังไม่พบ Secret ZEROWASTE_API_TOKEN ใน Supabase' }, 503)
      }

      if (operation === 'cron_sync' || operation === 'run_auto_sync') {
        const trigger = isCron ? 'cron' : 'manual'
        if (isCron && !autoSync.enabled) {
          return reply({ skipped: true, reason: 'disabled' })
        }
        let actorId = user?.id ?? null
        if (!actorId) {
          if (autoSync.updated_by) {
            const { data: up } = await admin.from('profiles').select('id,role,is_also_admin').eq('id', autoSync.updated_by).maybeSingle()
            if (up?.role === 'admin' || up?.is_also_admin === true) actorId = up.id
          }
          if (!actorId) {
            const { data: adm } = await admin.from('profiles').select('id').or('role.eq.admin,is_also_admin.is.true').limit(1).maybeSingle()
            actorId = adm?.id ?? null
          }
        }
        if (!actorId) {
          const lr = await saveLastRun({ status: 'error', trigger, source, message: 'ไม่พบบัญชีผู้ดูแลระบบสำหรับบันทึกคะแนน' })
          return reply({ ok: false, lastRun: lr }, isCron ? 200 : 503)
        }

        const upstream = await fetchResource(source, endpoints[source], token, fetchImpl)
        if (!upstream.ok) {
          const message = upstream.httpStatus ? `อ่านคะแนนจาก ZeroWaste ไม่สำเร็จ (HTTP ${upstream.httpStatus})` : 'เชื่อมต่อ ZeroWaste ไม่สำเร็จ'
          const lr = await saveLastRun({ status: 'error', trigger, source, message })
          return reply({ ok: false, error: message, lastRun: lr }, isCron ? 200 : 502)
        }
        let extracted
        try {
          extracted = extractZeroWasteScores(upstream.data, source, autoSync.score_set, { year: academicYear, semester })
        } catch (error) {
          const lr = await saveLastRun({ status: 'error', trigger, source, message: error.message })
          return reply({ ok: false, error: error.message, lastRun: lr }, isCron ? 200 : 422)
        }
        if (!extracted.scores.length) {
          const lr = await saveLastRun({
            status: 'noop', trigger, source, period: extracted.period,
            message: autoSync.score_set === 'term' && !extracted.termComplete
              ? 'ZeroWaste ยังไม่สรุปคะแนนรวมภาคเรียน'
              : 'ชุดคะแนนที่เลือกยังไม่มีคะแนนพร้อมนำเข้า',
            saved: 0, added: 0, replaced: 0, unchanged: 0, skipped: 0, unmatched: 0,
          })
          return reply({ ok: true, lastRun: lr })
        }

        const { data: preview, error: previewErr } = await admin.rpc('import_zerowaste_cleanliness', {
          p_actor: actorId, p_year: Number(academicYear), p_semester: Number(semester), p_source: source,
          p_period: extracted.period, p_source_max: extracted.sourceMax, p_scores: extracted.scores,
          p_overwrite: autoSync.overwrite, p_expected_preview: null,
        })
        if (previewErr) {
          const message = previewErr.message || 'ตรวจคะแนนความสะอาดไม่สำเร็จ'
          const lr = await saveLastRun({ status: 'error', trigger, source, period: extracted.period, message })
          return reply({ ok: false, error: message, lastRun: lr }, isCron ? 200 : 422)
        }
        if (Number(preview.blocked) > 0) {
          const lr = await saveLastRun({
            status: 'blocked', trigger, source, period: extracted.period,
            message: `พบข้อมูลต้องตรวจแก้ ${preview.blocked} รายการ จึงยังไม่เขียนทับคะแนน`,
            blocked: preview.blocked, unmatched: preview.unmatched,
          })
          return reply({ ok: false, lastRun: lr }, isCron ? 200 : 422)
        }
        const ready = Number(preview.added || 0) + Number(preview.replaced || 0)
        if (ready === 0) {
          const lr = await saveLastRun({
            status: 'noop', trigger, source, period: extracted.period,
            message: 'ข้อมูลตรงกันแล้ว ไม่มีคะแนนเปลี่ยนแปลง',
            saved: 0, added: 0, replaced: 0,
            unchanged: preview.unchanged || 0, skipped: preview.skipped || 0, unmatched: preview.unmatched || 0,
          })
          return reply({ ok: true, lastRun: lr })
        }
        const { data: imported, error: importErr } = await admin.rpc('import_zerowaste_cleanliness', {
          p_actor: actorId, p_year: Number(academicYear), p_semester: Number(semester), p_source: source,
          p_period: extracted.period, p_source_max: extracted.sourceMax, p_scores: extracted.scores,
          p_overwrite: autoSync.overwrite, p_expected_preview: preview.preview,
        })
        if (importErr) {
          const message = importErr.message || 'บันทึกคะแนนความสะอาดไม่สำเร็จ'
          const lr = await saveLastRun({ status: 'error', trigger, source, period: extracted.period, message })
          return reply({ ok: false, error: message, lastRun: lr }, isCron ? 200 : 422)
        }
        const lr = await saveLastRun({
          status: 'ok', trigger, source, period: extracted.period,
          message: `ซิงก์คะแนนแล้ว ${imported.saved} คน`,
          saved: imported.saved || 0, added: imported.added || 0, replaced: imported.replaced || 0,
          unchanged: imported.unchanged || 0, skipped: imported.skipped || 0, unmatched: imported.unmatched || 0,
        })
        return reply({ ok: true, lastRun: lr })
      }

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
