// 把生成好的声音打包进应用：node tools/voice/pack.mjs [声音编号] [音调]
// 音调 1 是原声，1.06 大约高一个半音；播放时才调整，录音保持原样
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { listClauses } from './list-lines.mjs'
import { toMp3 } from './sound.mjs'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const sid = Number(process.argv[2] ?? 23)
const pitch = Number(process.argv[3] ?? 1)
const numbers = JSON.parse(readFileSync(here(`./numbers/${sid}.json`), 'utf8'))

const index = {}
const chunks = []
let at = 0, seconds = 0
for (const key of (await listClauses()).keys()) {
  const file = here(`./wav/${sid}/pcm/${key}.pcm`)
  if (!numbers[key] && !existsSync(file)) throw new Error(`还没有生成：${key}`)
  const raw = numbers[key] ? Buffer.from(numbers[key].pcm, 'base64') : readFileSync(file)
  const samples = Float32Array.from({ length: raw.length >> 1 }, (_, i) => raw.readInt16LE(i * 2) / 32767)
  const mp3 = toMp3(samples, 24000, 32)
  index[key] = [at, mp3.length]
  chunks.push(mp3)
  at += mp3.length
  seconds += samples.length / 24000
}
writeFileSync(here('../../src/voice/clips.bin'), Buffer.concat(chunks))
writeFileSync(here('../../src/voice/clips.json'), JSON.stringify({ voice: sid, pitch, clips: index }))
console.log(`${chunks.length} 句，${(seconds / 60).toFixed(1)} 分钟，${(at / 1e6).toFixed(1)} MB`)
