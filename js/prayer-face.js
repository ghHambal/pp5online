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
          detector: { enabled: true, modelPath: 'blazeface.json', rotation: true, minConfidence: MIN_FACE_CONFIDENCE, maxDetected: 4 },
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

export async function getPrayerFaceEmbedding(human, source) {
  const result = await human.detect(source)
  const faces = (result.face ?? []).filter(face =>
    Array.isArray(face.embedding) && face.embedding.length >= 64 && Number(face.confidence) >= MIN_FACE_CONFIDENCE
    && Number(face.real) >= MIN_FACE_CONFIDENCE && Number(face.live) >= MIN_FACE_CONFIDENCE
  )
  if (faces.length !== 1) {
    const detectedCount = (result.face ?? []).length
    if (detectedCount > 1) throw new Error('ในภาพมีหลายใบหน้า กรุณาให้มีนักเรียนอยู่หน้ากล้องทีละคน')
    if (detectedCount === 1) throw new Error('ยืนยันใบหน้าจริงไม่ผ่าน ลองขยับหน้าและมองกล้องโดยตรง')
    throw new Error('ยังไม่พบใบหน้าชัดเจน ลองปรับแสงและหันหน้าตรง')
  }
  return { embedding: faces[0].embedding.map(Number), box: faces[0].box, confidence: Number(faces[0].confidence) }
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
