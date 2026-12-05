import { copyFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'node_modules', '@vladmandic', 'human', 'models')
const target = path.join(root, 'public', 'prayer-face-models')
const files = [
  'blazeface.json', 'blazeface.bin',
  'facemesh.json', 'facemesh.bin',
  'faceres.json', 'faceres.bin',
  'antispoof.json', 'antispoof.bin',
  'liveness.json', 'liveness.bin',
]

await mkdir(target, { recursive: true })
await Promise.all(files.map(file => copyFile(path.join(source, file), path.join(target, file))))
await copyFile(path.join(root, 'node_modules', '@vladmandic', 'human', 'LICENSE'), path.join(target, 'LICENSE-Human.txt'))
console.log(`Prepared ${files.length} local face model files`)
