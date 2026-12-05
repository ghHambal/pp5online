const MODEL_VERSION = 'human-3.3.6-faceres'
const MIN_FACE_CONFIDENCE = 0.6
let humanPromise

export async function getPrayerFaceModel() {
  if (!humanPromise) {
    humanPromise = (async () => {
      // Keep the large face-recognition runtime out of the prayer pages' initial chunk.
      const { Human } = await import('@vladmandic/human')
      const base = `${import.meta.env.BASE_URL || '/'}prayer-face-models/`
      const human = new Human({
        modelBasePath: base,
        cacheModels: true,
        face: {
          enabled: true,
          detector: { enabled: true, modelPath: 'blazeface.json', rotation: true, minConfidence: MIN_FACE_CONFIDENCE, maxDetected: 12 },
          mesh: { enabled: true, modelPath: 'facemesh.json' },
          description: { enabled: true, modelPath: 'faceres.json', minConfidence: MIN_FACE_CONFIDENCE },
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
      await human.load()
      return human
    })().catch(error => {
      humanPromise = null
      throw error
    })
  }
  return humanPromise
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

export async function getPrayerFaceEmbedding(human, source, { requireLiveness = true } = {}) {
  const result = await human.detect(source)
  const detected = result.face ?? []
  if (detected.length > 1) throw new Error('ในภาพมีหลายใบหน้า กรุณาให้มีนักเรียนอยู่หน้ากล้องทีละคน')
  const face = detected[0]
  if (!face) throw new Error('กล้องยังจับใบหน้าไม่ได้ ลองจัดหน้าให้อยู่ในเส้นประและเพิ่มแสง')
  if (!(Number(face.confidence) >= MIN_FACE_CONFIDENCE)) throw new Error('จับใบหน้าได้แต่ภาพยังไม่ชัดพอ ลองหันหน้าตรงและถือกล้องให้นิ่ง')
  if (!Array.isArray(face.embedding) || face.embedding.length < 64) throw new Error('อ่านรายละเอียดใบหน้าไม่สำเร็จ ลองถ่ายอีกครั้ง')
  if (requireLiveness && (!(Number(face.real) >= MIN_FACE_CONFIDENCE) || !(Number(face.live) >= MIN_FACE_CONFIDENCE))) {
    throw new Error('ระบบยังยืนยันใบหน้าจริงไม่ได้ กรุณามองกล้องและลองถ่ายอีกครั้ง')
  }
  return { embedding: face.embedding.map(Number), box: face.box, confidence: Number(face.confidence) }
}

export async function getPrayerFaceEmbeddings(human, source) {
  const result = await human.detect(source)
  const faces = (result.face ?? []).filter(face =>
    Array.isArray(face.embedding) && face.embedding.length >= 64 && Number(face.confidence) >= MIN_FACE_CONFIDENCE
    && Number(face.real) >= MIN_FACE_CONFIDENCE && Number(face.live) >= MIN_FACE_CONFIDENCE
  )
  return faces.map(face => ({ embedding: face.embedding.map(Number), box: face.box, confidence: Number(face.confidence) }))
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
    } else {
      frame.classList.replace('border-emerald-300', 'border-amber-300')
    }
    container.append(box)
  }
}

export function averagePrayerFaceEmbeddings(embeddings) {
  if (!Array.isArray(embeddings) || embeddings.length < 2) throw new Error('ต้องเก็บตัวอย่างใบหน้าอย่างน้อย 2 มุม')
  const size = embeddings[0]?.length
  if (!Number.isInteger(size) || size < 64 || embeddings.some(vector => !Array.isArray(vector) || vector.length !== size)) {
    throw new Error('ขนาดแม่แบบใบหน้าไม่ถูกต้อง')
  }
  const average = Array.from({ length: size }, (_, index) =>
    embeddings.reduce((sum, vector) => sum + Number(vector[index]), 0) / embeddings.length
  )
  const norm = Math.sqrt(average.reduce((sum, value) => sum + value * value, 0)) || 1
  return average.map(value => value / norm)
}

export { MODEL_VERSION as PRAYER_FACE_MODEL_VERSION }
