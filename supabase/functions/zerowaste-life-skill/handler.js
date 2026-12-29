const term = { academicYear: '2569', semester: '2', id: '01a18051-ecaf-7a1f-9663-c3736a25333e' }
const resources = ['students', 'classes']
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
}
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers })
const authOptions = { persistSession: false, autoRefreshToken: false }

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

async function checkResource(resource, token, fetchImpl) {
  const url = new URL(`https://zerowaste.azizstan.net/api/v1/pp5/terms/${term.id}/${resource}`)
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
    return { resource, ok: true, httpStatus, shape: describeShape(data) }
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
        return reply({ error: 'เฉพาะผู้ดูแลระบบที่ตรวจการเชื่อมต่อ ZeroWaste ได้' }, 403)
      }

      const { data: configRows, error: configError } = await admin.from('system_config')
        .select('key,value').in('key', ['academicYear', 'semester'])
      if (configError) return reply({ error: 'โหลดภาคเรียนปัจจุบันไม่สำเร็จ' }, 503)
      const config = Object.fromEntries((configRows ?? []).map(row => [row.key, String(row.value)]))
      if (config.academicYear !== term.academicYear || config.semester !== term.semester) {
        return reply({ error: 'ลิงก์ ZeroWaste ที่ตั้งไว้ใช้เฉพาะภาคเรียน 2/2569' }, 409)
      }
      const token = env.zeroWasteToken?.trim()
      if (!token) return reply({ error: 'ยังไม่พบ Secret ZEROWASTE_API_TOKEN ใน Supabase' }, 503)

      const checks = await Promise.all(resources.map(resource => checkResource(resource, token, fetchImpl)))
      return reply({ checks })
    } catch {
      return reply({ error: 'ตรวจการเชื่อมต่อ ZeroWaste ไม่สำเร็จ กรุณาลองใหม่' }, 503)
    }
  }
}
