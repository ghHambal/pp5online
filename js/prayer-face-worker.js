let cv
let detector
let recognizer

function reply(id, values) {
  self.postMessage({ id, ...values })
}

function waitForOpenCv() {
  return new Promise((resolve, reject) => {
    const startedAt = Date.now()
    const check = () => {
      if (self.cv?.FaceDetectorYN && self.cv?.readNetFromONNX && self.cv?.FS_createDataFile) {
        cv = self.cv
        resolve()
      } else if (Date.now() - startedAt > 90_000) {
        reject(new Error('OpenCV.js เปิดใช้งานไม่สำเร็จภายใน 90 วินาที'))
      } else setTimeout(check, 50)
    }
    check()
  })
}

function l2Normalize(values) {
  const length = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0))
  if (!Number.isFinite(length) || length < 1e-8) throw new Error('สร้างแม่แบบ SFace ไม่สำเร็จ')
  return values.map(value => value / length)
}

function similarityTransform(landmarks) {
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
  if (denominator <= 0) throw new Error('จัดตำแหน่งใบหน้าไม่สำเร็จ')
  coefficientA /= denominator
  coefficientB /= denominator
  const translateX = meanTargetX - coefficientA * meanSourceX + coefficientB * meanSourceY
  const translateY = meanTargetY - coefficientB * meanSourceX - coefficientA * meanSourceY
  return cv.matFromArray(2, 3, cv.CV_32FC1, [
    coefficientA, -coefficientB, translateX,
    coefficientB, coefficientA, translateY,
  ])
}

function extractEmbedding(image, row) {
  const values = Array.from(row)
  const face = {
    box: values.slice(0, 4),
    confidence: Number(values[14]),
    landmarks: Array.from({ length: 5 }, (_, index) => [Number(values[4 + index * 2]), Number(values[5 + index * 2])]),
  }
  const transform = similarityTransform(face.landmarks)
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

function detect(buffer, width, height) {
  if (!detector || !recognizer) throw new Error('โมเดลใบหน้ายังไม่พร้อม')
  const rgba = new cv.Mat(height, width, cv.CV_8UC4)
  const image = new cv.Mat()
  const output = new cv.Mat()
  try {
    rgba.data.set(new Uint8Array(buffer))
    cv.cvtColor(rgba, image, cv.COLOR_RGBA2BGR)
    detector.setInputSize(new cv.Size(image.cols, image.rows))
    detector.detect(image, output)
    const faces = []
    for (let index = 0; index < output.rows; index += 1) {
      const row = output.data32F.slice(index * 15, (index + 1) * 15)
      const face = extractEmbedding(image, row)
      if (face.confidence >= 0.6 && face.box[2] >= 64 && face.box[3] >= 64) faces.push(face)
    }
    return faces
  } finally {
    rgba.delete()
    image.delete()
    output.delete()
  }
}

self.onmessage = async event => {
  const { id, type, ...payload } = event.data ?? {}
  try {
    if (type === 'load-opencv') {
      reply(id, { progress: 'กำลังเริ่ม OpenCV.js ในพื้นหลัง…' })
      importScripts(payload.scriptUrl)
      await waitForOpenCv()
      reply(id, { result: true })
      return
    }
    if (type === 'load-models') {
      reply(id, { progress: 'กำลังเตรียมโมเดล YuNet/SFace…' })
      for (const path of ['/prayer-yunet.onnx', '/prayer-sface-int8.onnx']) {
        try { cv.FS_unlink(path) } catch {}
      }
      cv.FS_createDataFile('/', 'prayer-yunet.onnx', new Uint8Array(payload.yunetBytes), true, false, false)
      cv.FS_createDataFile('/', 'prayer-sface-int8.onnx', new Uint8Array(payload.sfaceBytes), true, false, false)
      detector = new cv.FaceDetectorYN('/prayer-yunet.onnx', '', new cv.Size(320, 320), 0.8, 0.3, 5000)
      recognizer = cv.readNetFromONNX('/prayer-sface-int8.onnx')
      reply(id, { result: true })
      return
    }
    if (type === 'detect') {
      const faces = detect(payload.buffer, payload.width, payload.height)
      reply(id, { result: faces })
      return
    }
    throw new Error('คำสั่งประมวลผลใบหน้าไม่รู้จัก')
  } catch (error) {
    reply(id, { error: error?.message || 'ประมวลผลใบหน้าไม่สำเร็จ' })
  }
}
