const MODEL_VERSION = 'opencv-yunet-sface-int8-2021dec-v1'
const MIN_FACE_CONFIDENCE = 0.6
const MIN_LIVENESS_SCORE = 0.6
const PRAYER_FACE_MATCH_THRESHOLD = 0.363
const PRAYER_FACE_MATCH_MARGIN = 0.08
export const PRAYER_FACE_MATCH_MODE_KEY = 'prayer_face_match_mode'
let modelPromise
let livenessPromise

export async function loadPrayerFaceMatchTemplates(supabase, onProgress) {
  const pageSize = 500
  const templates = []
  for (let offset = 0; ; offset += pageSize) {
    reportProgress(onProgress, `กำลังโหลดแม่แบบใบหน้าในเครื่อง ${templates.length} คน…`)
    const { data, error } = await supabase.rpc('prayer_face_get_match_templates', {
      p_offset: offset,
      p_limit: pageSize,
    })
    if (error) throw error
    const page = Array.isArray(data) ? data : []
    templates.push(...page.map(row => ({
      student: {
        id: Number(row.student_id),
        student_code: row.student_code,
        full_name: row.full_name,
        main_room: row.main_room,
        image_url: row.image_url,
      },
      embedding: Float32Array.from(Array.isArray(row.embedding) ? row.embedding : []),
    })).filter(row => Number.isFinite(row.student.id) && row.embedding.length === 128))
    if (page.length < pageSize) break
  }
  if (!templates.length) throw new Error('ยังไม่มีแม่แบบใบหน้าที่พร้อมใช้งาน')
  return templates
}

export function matchPrayerFaceEmbeddingsLocally(embeddings, templates) {
  const usedIds = new Set()
  return embeddings.map((embedding, faceIndex) => {
    if (!Array.isArray(embedding) && !(embedding instanceof Float32Array)) {
      return { face_index: faceIndex, matched: false, reason: 'invalid_embedding' }
    }
    let best = null
    let second = null
    for (const template of templates) {
      const id = Number(template.student?.id)
      const candidate = template.embedding
      if (!Number.isFinite(id) || candidate?.length !== 128) continue
      let similarity = 0
      for (let i = 0; i < 128; i += 1) similarity += Number(embedding[i]) * Number(candidate[i])
      if (!Number.isFinite(similarity)) continue
      similarity = Math.max(-1, Math.min(1, similarity))
      const match = { id, student: template.student, similarity }
      if (!best || similarity > best.similarity) { second = best; best = match }
      else if (!second || similarity > second.similarity) second = match
    }
    const margin = best && second ? best.similarity - second.similarity : Infinity
    if (!best || best.similarity < PRAYER_FACE_MATCH_THRESHOLD || margin < PRAYER_FACE_MATCH_MARGIN || usedIds.has(best.id)) {
      return {
        face_index: faceIndex,
        matched: false,
        similarity: best?.similarity ?? null,
        reason: !best ? 'no_templates' : best.similarity < PRAYER_FACE_MATCH_THRESHOLD ? 'low_similarity' : 'ambiguous',
      }
    }
    usedIds.add(best.id)
    return {
      face_index: faceIndex,
      matched: true,
      student: best.student,
      similarity: best.similarity,
    }
  })
}

export function matchRecentPrayerFaceTracks(detectedFaces, recentMatches) {
  const usedIds = new Set()
  return detectedFaces.map((face, faceIndex) => {
    const box = face.box?.map(Number)
    if (!box || box.length < 4 || !face.embedding) return { face_index: faceIndex, matched: false }
    const [x, y, width, height] = box
    const centerX = x + width / 2
    const centerY = y + height / 2
    let best = null
    let second = null
    for (const template of recentMatches) {
      const id = Number(template.student?.id)
      const previousBox = template.box?.map(Number)
      const previousEmbedding = template.embedding
      if (!Number.isFinite(id) || usedIds.has(id) || previousBox?.length < 4 || previousEmbedding?.length !== 128) continue
      const [oldX, oldY, oldWidth, oldHeight] = previousBox
      const overlapWidth = Math.max(0, Math.min(x + width, oldX + oldWidth) - Math.max(x, oldX))
      const overlapHeight = Math.max(0, Math.min(y + height, oldY + oldHeight) - Math.max(y, oldY))
      const intersection = overlapWidth * overlapHeight
      const union = width * height + oldWidth * oldHeight - intersection
      const iou = union > 0 ? intersection / union : 0
      const oldCenterX = oldX + oldWidth / 2
      const oldCenterY = oldY + oldHeight / 2
      const size = Math.max(width, height, oldWidth, oldHeight)
      const centerDistance = Math.hypot(centerX - oldCenterX, centerY - oldCenterY)
      if (iou < 0.12 && centerDistance > size * 0.65) continue
      let similarity = 0
      for (let i = 0; i < 128; i += 1) similarity += Number(face.embedding[i]) * Number(previousEmbedding[i])
      if (!Number.isFinite(similarity)) continue
      similarity = Math.max(-1, Math.min(1, similarity))
      const candidate = { id, student: template.student, similarity }
      if (!best || similarity > best.similarity) { second = best; best = candidate }
      else if (!second || similarity > second.similarity) second = candidate
    }
    if (!best || best.similarity < 0.68 || (second && best.similarity - second.similarity < PRAYER_FACE_MATCH_MARGIN)) {
      return { face_index: faceIndex, matched: false, similarity: best?.similarity ?? null, reason: 'low_similarity' }
    }
    usedIds.add(best.id)
    return { face_index: faceIndex, matched: true, student: best.student, similarity: best.similarity }
  })
}

function withTimeout(promise, timeoutMs, message) {
  let timer
  return Promise.race([
    promise,
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), timeoutMs) }),
  ]).finally(() => clearTimeout(timer))
}

function reportProgress(onProgress, message) {
  if (typeof onProgress === 'function') onProgress(message)
}

function createFaceWorker() {
  if (typeof Worker === 'undefined') throw new Error('เบราว์เซอร์นี้ไม่รองรับ Worker สำหรับประมวลผลใบหน้า')
  const worker = new Worker(new URL('./prayer-face-worker.js', import.meta.url), { type: 'classic' })
  const pending = new Map()
  let sequence = 0

  const failPending = error => {
    for (const request of pending.values()) {
      clearTimeout(request.timer)
      request.reject(error)
    }
    pending.clear()
  }
  worker.onmessage = event => {
    const message = event.data ?? {}
    const request = pending.get(message.id)
    if (!request) return
    if (message.progress) { request.onProgress?.(message.progress); return }
    pending.delete(message.id)
    clearTimeout(request.timer)
    if (message.error) request.reject(new Error(message.error))
    else request.resolve(message.result)
  }
  worker.onerror = event => {
    const message = event.message || 'Worker ประมวลผลใบหน้าเริ่มทำงานไม่สำเร็จ'
    failPending(new Error(message))
    worker.terminate()
  }
  worker.onmessageerror = () => {
    failPending(new Error('รับผลจาก Worker ไม่สำเร็จ กรุณาลองใหม่'))
    worker.terminate()
  }

  return {
    request(type, payload = {}, { transfer = [], onProgress, timeoutMs = 60_000 } = {}) {
      const id = ++sequence
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id)
          worker.terminate()
          reject(new Error(type === 'load-opencv'
            ? 'OpenCV.js ใช้เวลาเริ่มเกิน 3 นาที ลองเชื่อมต่อ Wi-Fi หรือใช้ QR Code แทน'
            : 'ประมวลผลใบหน้านานเกินกำหนด กรุณาลองใหม่'))
        }, timeoutMs)
        pending.set(id, { resolve, reject, timer, onProgress })
        try { worker.postMessage({ id, type, ...payload }, transfer) }
        catch (error) { pending.delete(id); clearTimeout(timer); reject(error) }
      })
    },
    terminate() { worker.terminate(); failPending(new Error('ยกเลิกการเตรียมโมเดลใบหน้า')) },
  }
}

async function loadOpenCv(worker, onProgress) {
  reportProgress(onProgress, 'กำลังเปิด OpenCV.js ในพื้นหลัง…')
  const base = `${import.meta.env.BASE_URL || '/'}opencv-face/`
  let elapsed = 0
  const timer = setInterval(() => {
    elapsed += 5
    reportProgress(onProgress, `OpenCV.js กำลังเริ่มในพื้นหลัง · ${elapsed} วินาที`)
  }, 5_000)
  try {
    await worker.request('load-opencv', { scriptUrl: `${base}opencv.js` }, { onProgress, timeoutMs: 180_000 })
  } finally {
    clearInterval(timer)
  }
}

async function loadHumanLiveness() {
  const { Human } = await import('@vladmandic/human')
  const base = `${import.meta.env.BASE_URL || '/'}prayer-face-models/`
  const human = new Human({
    backend: 'webgl',
    modelBasePath: base,
    cacheModels: true,
    face: {
      enabled: true,
      detector: { enabled: true, modelPath: 'blazeface.json', rotation: true, minConfidence: MIN_FACE_CONFIDENCE, maxDetected: 12 },
      mesh: { enabled: false },
      description: { enabled: false },
      iris: { enabled: false },
      emotion: { enabled: false },
      gear: { enabled: false },
      antispoof: { enabled: true, modelPath: 'antispoof.json' },
      liveness: { enabled: true, modelPath: 'liveness.json' },
    },
    body: { enabled: false },
    hand: { enabled: false },
    object: { enabled: false },
    segmentation: { enabled: false },
    gesture: { enabled: false },
  })
  await withTimeout(human.load(), 90_000, 'เตรียมโมเดลตรวจ liveness นานเกิน 90 วินาที กรุณาลองใหม่หรือใช้ QR Code')
  return human
}

async function readModelResponse(response, label, onProgress) {
  if (!response.ok) throw new Error(`ดาวน์โหลด ${label} ไม่สำเร็จ (HTTP ${response.status})`)
  if (!response.body?.getReader) {
    reportProgress(onProgress, `กำลังดาวน์โหลด ${label}…`)
    return response.arrayBuffer()
  }
  const total = Number(response.headers.get('content-length'))
  const reader = response.body.getReader()
  // Fetch may expose a decompressed stream while Content-Length still reflects
  // the encoded response size. Grow as bytes arrive instead of trusting it.
  let buffer = new Uint8Array(Number.isSafeInteger(total) && total > 0 ? Math.min(total, 1_048_576) : 65_536)
  let loaded = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    const required = loaded + value.byteLength
    if (required > buffer.byteLength) {
      const capacity = Math.max(required, buffer.byteLength * 2)
      const expanded = new Uint8Array(capacity)
      expanded.set(buffer.subarray(0, loaded))
      buffer = expanded
    }
    buffer.set(value, loaded)
    loaded += value.byteLength
    const size = `${(loaded / 1_048_576).toFixed(1)} MB`
    reportProgress(onProgress, `กำลังดาวน์โหลด ${label} ${size}…`)
  }
  return buffer.slice(0, loaded).buffer
}

async function fetchRecognitionModels(base, onProgress) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 180_000)
  try {
    reportProgress(onProgress, 'กำลังดาวน์โหลดโมเดลตรวจจับ YuNet…')
    const yunetResponse = await fetch(`${base}yunet.onnx`, { cache: 'force-cache', signal: controller.signal })
    const yunetBytes = await readModelResponse(yunetResponse, 'YuNet', onProgress)
    reportProgress(onProgress, 'YuNet พร้อมแล้ว · กำลังดาวน์โหลดโมเดลจับคู่ SFace…')
    const sfaceResponse = await fetch(`${base}sface-int8.onnx`, { cache: 'force-cache', signal: controller.signal })
    const sfaceBytes = await readModelResponse(sfaceResponse, 'SFace', onProgress)
    return [yunetBytes, sfaceBytes]
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('ดาวน์โหลดโมเดลนานเกิน 180 วินาที กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่')
    throw error
  } finally {
    clearTimeout(timer)
  }
}

async function loadModel(onProgress) {
  const base = `${import.meta.env.BASE_URL || '/'}opencv-face/`
  const worker = createFaceWorker()
  try {
    await loadOpenCv(worker, onProgress)
    const [yunetBytes, sfaceBytes] = await fetchRecognitionModels(base, onProgress)
    reportProgress(onProgress, 'ดาวน์โหลดครบแล้ว · กำลังเตรียม YuNet/SFace ในพื้นหลัง…')
    await worker.request('load-models', { yunetBytes, sfaceBytes }, {
      transfer: [yunetBytes, sfaceBytes], onProgress, timeoutMs: 90_000,
    })
    reportProgress(onProgress, 'โมเดลใบหน้าพร้อมแล้ว')
    return { worker }
  } catch (error) {
    worker.terminate()
    throw error
  }
}

export async function getPrayerFaceModel({ onProgress } = {}) {
  if (!modelPromise) {
    modelPromise = loadModel(onProgress).catch(error => {
      modelPromise = null
      throw error
    })
  }
  return modelPromise
}

export async function preparePrayerFaceLiveness(onProgress) {
  if (!livenessPromise) {
    reportProgress(onProgress, 'กำลังเตรียมโมเดลตรวจ liveness…')
    livenessPromise = loadHumanLiveness().catch(error => {
      livenessPromise = null
      throw error
    })
  }
  return livenessPromise
}

export async function startPrayerFaceCamera(video) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('อุปกรณ์หรือเบราว์เซอร์นี้เปิดกล้องไม่ได้')
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } },
  })
  video.srcObject = stream
  await video.play()
  return stream
}

export function stopPrayerFaceCamera(video, stream) {
  for (const track of stream?.getTracks?.() ?? []) track.stop()
  if (video) {
    video.pause()
    video.srcObject = null
  }
}

function l2Normalize(values) {
  const length = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0))
  if (!Number.isFinite(length) || length < 1e-8) throw new Error('สร้างแม่แบบ SFace ไม่สำเร็จ ลองถ่ายอีกครั้ง')
  return values.map(value => value / length)
}

function intersectionOverUnion(left, right) {
  const [lx, ly, lw, lh] = left.map(Number)
  const [rx, ry, rw, rh] = right.map(Number)
  const width = Math.max(0, Math.min(lx + lw, rx + rw) - Math.max(lx, rx))
  const height = Math.max(0, Math.min(ly + lh, ry + rh) - Math.max(ly, ry))
  const overlap = width * height
  return overlap / Math.max(1, lw * lh + rw * rh - overlap)
}

async function getLiveFaces(model, source) {
  const human = model.human || await preparePrayerFaceLiveness()
  model.human = human
  const result = await human.detect(source)
  return (result.face ?? []).map(face => ({
    box: Array.isArray(face.box) ? face.box.map(Number) : [],
    real: Number(face.real),
    live: Number(face.live),
  }))
}

function hasLiveMatch(face, liveFaces) {
  const closest = liveFaces.reduce((best, candidate) =>
    intersectionOverUnion(face.box, candidate.box) > intersectionOverUnion(face.box, best?.box ?? [0, 0, 0, 0])
      ? candidate : best, null)
  return closest
    && intersectionOverUnion(face.box, closest.box) >= 0.35
    && closest.real >= MIN_LIVENESS_SCORE
    && closest.live >= MIN_LIVENESS_SCORE
}

async function detectSFaceEmbeddings(model, source, { requireLiveness = true } = {}) {
  const width = Number(source?.videoWidth || source?.naturalWidth || source?.width)
  const height = Number(source?.videoHeight || source?.naturalHeight || source?.height)
  if (!width || !height) throw new Error('กล้องยังไม่พร้อม กรุณารอสักครู่แล้วลองใหม่')
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  context.drawImage(source, 0, 0, width, height)
  const frame = context.getImageData(0, 0, width, height)
  const detectPromise = model.worker.request('detect', {
    width, height, buffer: frame.data.buffer,
  }, { transfer: [frame.data.buffer], timeoutMs: 20_000 })
  const livePromise = requireLiveness ? getLiveFaces(model, source) : Promise.resolve(null)
  const [faces, liveFaces] = await Promise.all([detectPromise, livePromise])
  return requireLiveness ? faces.filter(face => hasLiveMatch(face, liveFaces)) : faces
}

export async function getPrayerFaceEmbedding(model, source, { requireLiveness = true } = {}) {
  const result = await detectSFaceEmbeddings(model, source, { requireLiveness })
  if (result.length > 1) throw new Error('ในภาพมีหลายใบหน้า กรุณาให้มีนักเรียนอยู่หน้ากล้องทีละคน')
  const face = result[0]
  if (!face) {
    if (requireLiveness) throw new Error('ระบบยังยืนยันใบหน้าจริงไม่ได้ จัดหน้าให้อยู่ในกรอบและมองกล้องอีกครั้ง')
    throw new Error('กล้องยังจับใบหน้าไม่ได้ ลองจัดหน้าให้อยู่ในเส้นประและเพิ่มแสง')
  }
  return face
}

export async function getPrayerFaceEmbeddings(model, source) {
  return detectSFaceEmbeddings(model, source, { requireLiveness: true })
}

export function renderPrayerFaceOverlays(container, detectedFaces, video) {
  if (!container) return
  container.replaceChildren()
  const frameWidth = Number(video?.videoWidth)
  const frameHeight = Number(video?.videoHeight)
  if (!frameWidth || !frameHeight) return
  const containerRect = container.getBoundingClientRect()
  const videoRect = video.getBoundingClientRect()
  if (!containerRect.width || !containerRect.height || !videoRect.width || !videoRect.height) return
  const fit = getComputedStyle(video).objectFit
  const scale = fit === 'cover'
    ? Math.max(videoRect.width / frameWidth, videoRect.height / frameHeight)
    : Math.min(videoRect.width / frameWidth, videoRect.height / frameHeight)
  const renderedWidth = frameWidth * scale
  const renderedHeight = frameHeight * scale
  const offsetX = videoRect.left - containerRect.left + (videoRect.width - renderedWidth) / 2
  const offsetY = videoRect.top - containerRect.top + (videoRect.height - renderedHeight) / 2
  for (const face of detectedFaces ?? []) {
    const [x, y, width, height] = Array.isArray(face.box) ? face.box.map(Number) : []
    if (![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) continue
    const left = Math.max(0, Math.min(containerRect.width, offsetX + x * scale))
    const top = Math.max(0, Math.min(containerRect.height, offsetY + y * scale))
    const right = Math.max(left, Math.min(containerRect.width, offsetX + (x + width) * scale))
    const bottom = Math.max(top, Math.min(containerRect.height, offsetY + (y + height) * scale))
    const box = document.createElement('div')
    box.className = 'absolute'
    box.style.left = `${left}px`
    box.style.top = `${top}px`
    box.style.width = `${Math.max(2, right - left)}px`
    box.style.height = `${Math.max(2, bottom - top)}px`
    const isMatched = Boolean(face.matchResult?.matched || face.student)
    const frame = document.createElement('div')
    frame.className = `absolute inset-0 rounded-lg border-2 ${isMatched ? 'border-emerald-300' : face.matchResult ? 'border-rose-400' : 'border-amber-300'} shadow-[0_0_0_1px_rgba(15,23,42,.55)]`
    box.append(frame)
    if (isMatched || face.matchResult) {
      const label = document.createElement('span')
      label.className = `absolute bottom-full left-0 mb-0.5 max-w-[min(18rem,80vw)] truncate rounded-md ${isMatched ? 'bg-emerald-700' : 'bg-rose-700'} px-2 py-1 text-[11px] font-extrabold leading-tight text-white shadow`
      const score = Number(face.matchResult?.similarity ?? face.student?.similarity)
      const scoreLabel = Number.isFinite(score) ? ` · คล้าย ${Math.round(Math.max(0, Math.min(1, score)) * 100)}%` : ''
      label.textContent = isMatched
        ? `${face.student.student_code} · ${face.student.full_name}${scoreLabel}`
        : `ยังยืนยันไม่ได้${scoreLabel}${face.matchResult?.reason === 'ambiguous' ? ' · ผลกำกวม' : face.matchResult?.reason === 'low_similarity' ? ' · คะแนนต่ำ' : ''}`
      box.append(label)
    }
    container.append(box)
  }
}

export function averagePrayerFaceEmbeddings(embeddings) {
  if (!Array.isArray(embeddings) || embeddings.length < 2) throw new Error('ต้องเก็บตัวอย่างใบหน้าอย่างน้อย 2 มุม')
  const size = embeddings[0]?.length
  if (!Number.isInteger(size) || size !== 128 || embeddings.some(vector => !Array.isArray(vector) || vector.length !== size)) {
    throw new Error('ขนาดแม่แบบ SFace ไม่ถูกต้อง')
  }
  return l2Normalize(Array.from({ length: size }, (_, index) =>
    embeddings.reduce((sum, vector) => sum + Number(vector[index]), 0) / embeddings.length
  ))
}

export { MODEL_VERSION as PRAYER_FACE_MODEL_VERSION }
