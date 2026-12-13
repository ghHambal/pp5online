const MODEL_VERSION = 'opencv-yunet-sface-int8-2021dec-v1'
const MIN_FACE_CONFIDENCE = 0.6
const MIN_LIVENESS_SCORE = 0.6
const MIN_FACE_EDGE = 64
let modelPromise
let openCvPromise
let livenessPromise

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

function waitForOpenCv(timeoutMs = 90_000) {
  if (window.cv?.FaceDetectorYN) return Promise.resolve(window.cv)
  return new Promise((resolve, reject) => {
    const startedAt = Date.now()
    const check = () => {
      if (window.cv?.FaceDetectorYN && window.cv?.readNetFromONNX && window.cv?.FS_createDataFile) {
        resolve(window.cv)
      } else if (Date.now() - startedAt > timeoutMs) {
        reject(new Error('เตรียม OpenCV ไม่สำเร็จเกิน 90 วินาที ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่'))
      } else setTimeout(check, 50)
    }
    check()
  })
}

function loadOpenCv(onProgress) {
  if (window.cv?.FaceDetectorYN) return waitForOpenCv()
  if (!openCvPromise) {
    openCvPromise = (async () => {
      reportProgress(onProgress, 'กำลังโหลด OpenCV.js… ครั้งแรกอาจใช้เวลาตามความเร็วอินเทอร์เน็ต')
      const script = document.createElement('script')
      script.src = `${import.meta.env.BASE_URL || '/'}opencv-face/opencv.js`
      script.async = true
      script.dataset.prayerOpencv = 'true'
      const loaded = new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('ดาวน์โหลด OpenCV.js นานเกิน 90 วินาที ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่')), 90_000)
        script.onload = () => { clearTimeout(timer); resolve() }
        script.onerror = () => { clearTimeout(timer); reject(new Error('โหลด OpenCV.js ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่')) }
        document.head.append(script)
      })
      try {
        await loaded
        return await waitForOpenCv()
      } catch (error) {
        script.remove()
        throw error
      }
    })().catch(error => {
      openCvPromise = null
      throw error
    })
  }
  return openCvPromise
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
  const buffer = total > 0 ? new Uint8Array(total) : null
  const chunks = buffer ? null : []
  let loaded = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (buffer) buffer.set(value, loaded)
    else chunks.push(value)
    loaded += value.byteLength
    const size = `${(loaded / 1_048_576).toFixed(1)} MB`
    const progress = total > 0 ? ` (${Math.min(100, Math.round(loaded / total * 100))}%)` : ''
    reportProgress(onProgress, `กำลังดาวน์โหลด ${label} ${size}${progress}…`)
  }
  if (buffer) return loaded === buffer.byteLength ? buffer.buffer : buffer.slice(0, loaded).buffer
  const bytes = new Uint8Array(loaded)
  let offset = 0
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
  return bytes.buffer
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
  const cv = await loadOpenCv(onProgress)
  const [yunetBytes, sfaceBytes] = await fetchRecognitionModels(base, onProgress)
  reportProgress(onProgress, 'ดาวน์โหลดครบแล้ว · กำลังเตรียมตัวตรวจจับและจับคู่ใบหน้า…')
  for (const path of ['/prayer-yunet.onnx', '/prayer-sface-int8.onnx']) {
    try { cv.FS_unlink(path) } catch {}
  }
  cv.FS_createDataFile('/', 'prayer-yunet.onnx', new Uint8Array(yunetBytes), true, false, false)
  cv.FS_createDataFile('/', 'prayer-sface-int8.onnx', new Uint8Array(sfaceBytes), true, false, false)
  const detector = new cv.FaceDetectorYN('/prayer-yunet.onnx', '', new cv.Size(320, 320), 0.8, 0.3, 5000)
  const recognizer = cv.readNetFromONNX('/prayer-sface-int8.onnx')
  reportProgress(onProgress, 'โมเดลใบหน้าพร้อมแล้ว')
  return { cv, detector, recognizer }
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

function similarityTransform(cv, landmarks) {
  const target = [
    [38.2946, 51.6963], [73.5318, 51.5014], [56.0252, 71.7366],
    [41.5493, 92.3655], [70.7299, 92.2041],
  ]
  const sourceX = landmarks.map(point => point[0])
  const sourceY = landmarks.map(point => point[1])
  const meanSourceX = sourceX.reduce((sum, value) => sum + value, 0) / 5
  const meanSourceY = sourceY.reduce((sum, value) => sum + value, 0) / 5
  const meanTargetX = target.reduce((sum, point) => sum + point[0], 0) / 5
  const meanTargetY = target.reduce((sum, point) => sum + point[1], 0) / 5
  let denominator = 0
  let coefficientA = 0
  let coefficientB = 0
  for (let index = 0; index < 5; index += 1) {
    const sx = sourceX[index] - meanSourceX
    const sy = sourceY[index] - meanSourceY
    const tx = target[index][0] - meanTargetX
    const ty = target[index][1] - meanTargetY
    denominator += sx * sx + sy * sy
    coefficientA += sx * tx + sy * ty
    coefficientB += sx * ty - sy * tx
  }
  if (denominator <= 0) throw new Error('จัดตำแหน่งใบหน้าไม่สำเร็จ ลองถ่ายอีกครั้ง')
  coefficientA /= denominator
  coefficientB /= denominator
  const translateX = meanTargetX - coefficientA * meanSourceX + coefficientB * meanSourceY
  const translateY = meanTargetY - coefficientB * meanSourceX - coefficientA * meanSourceY
  return cv.matFromArray(2, 3, cv.CV_32FC1, [
    coefficientA, -coefficientB, translateX,
    coefficientB, coefficientA, translateY,
  ])
}

function openCvImage(cv, source) {
  const width = Number(source?.videoWidth || source?.naturalWidth || source?.width)
  const height = Number(source?.videoHeight || source?.naturalHeight || source?.height)
  if (!width || !height) throw new Error('กล้องยังไม่พร้อม กรุณารอสักครู่แล้วลองใหม่')
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  context.drawImage(source, 0, 0, width, height)
  const rgba = cv.imread(canvas)
  const bgr = new cv.Mat()
  cv.cvtColor(rgba, bgr, cv.COLOR_RGBA2BGR)
  rgba.delete()
  return bgr
}

function l2Normalize(values) {
  const length = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0))
  if (!Number.isFinite(length) || length < 1e-8) throw new Error('สร้างแม่แบบ SFace ไม่สำเร็จ ลองถ่ายอีกครั้ง')
  return values.map(value => value / length)
}

function extractSFaceEmbedding(model, image, detectorRow) {
  const { cv, recognizer } = model
  const row = Array.from(detectorRow)
  const face = {
    box: row.slice(0, 4),
    confidence: Number(row[14]),
    landmarks: Array.from({ length: 5 }, (_, index) => [Number(row[4 + index * 2]), Number(row[5 + index * 2])]),
  }
  const transform = similarityTransform(cv, face.landmarks)
  const aligned = new cv.Mat()
  let blob
  let output
  try {
    cv.warpAffine(image, aligned, transform, new cv.Size(112, 112), cv.INTER_LINEAR, cv.BORDER_CONSTANT, new cv.Scalar(0, 0, 0, 0))
    blob = cv.blobFromImage(aligned, 1, new cv.Size(112, 112), new cv.Scalar(0, 0, 0, 0), true, false, cv.CV_32F)
    recognizer.setInput(blob)
    output = recognizer.forward()
    face.embedding = l2Normalize(Array.from(output.data32F, Number))
    return face
  } finally {
    transform.delete()
    aligned.delete()
    blob?.delete()
    output?.delete()
  }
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
  const image = openCvImage(model.cv, source)
  const output = new model.cv.Mat()
  try {
    model.detector.setInputSize(new model.cv.Size(image.cols, image.rows))
    model.detector.detect(image, output)
    const faces = []
    for (let index = 0; index < output.rows; index += 1) {
      const row = output.row(index)
      let face
      try { face = extractSFaceEmbedding(model, image, row) } finally { row.delete() }
      if (face.confidence < MIN_FACE_CONFIDENCE || face.box[2] < MIN_FACE_EDGE || face.box[3] < MIN_FACE_EDGE) continue
      faces.push(face)
    }
    if (!requireLiveness || !faces.length) return faces
    const liveFaces = await getLiveFaces(model, source)
    return faces.filter(face => hasLiveMatch(face, liveFaces))
  } finally {
    output.delete()
    image.delete()
  }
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
  for (const face of detectedFaces ?? []) {
    const [x, y, width, height] = Array.isArray(face.box) ? face.box.map(Number) : []
    if (![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) continue
    const left = Math.max(0, Math.min(100, x / frameWidth * 100))
    const top = Math.max(0, Math.min(96, y / frameHeight * 100))
    const box = document.createElement('div')
    box.className = 'absolute'
    box.style.left = `${left}%`
    box.style.top = `${top}%`
    box.style.width = `${Math.max(2, Math.min(100 - left, width / frameWidth * 100))}%`
    box.style.height = `${Math.max(2, Math.min(100 - top, height / frameHeight * 100))}%`
    const frame = document.createElement('div')
    frame.className = 'absolute inset-0 rounded-lg border-2 border-emerald-300 shadow-[0_0_0_1px_rgba(15,23,42,.55)]'
    box.append(frame)
    if (face.student) {
      const label = document.createElement('span')
      label.className = 'absolute bottom-full left-0 mb-0.5 max-w-[min(15rem,75vw)] truncate rounded-md bg-emerald-700 px-2 py-1 text-[11px] font-extrabold leading-tight text-white shadow'
      label.textContent = `${face.student.student_code} · ${face.student.full_name}`
      box.append(label)
    } else frame.classList.replace('border-emerald-300', 'border-amber-300')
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
