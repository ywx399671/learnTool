// 把生成好的声音打包进应用：node tools/voice/pack.mjs [声音编号] [音调]
// 音调 1 是原声，1.06 大约高一个半音；播放时才调整，录音保持原样
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { listClauses } from './list-lines.mjs'
import { toMp3 } from './sound.mjs'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const sid = Number(process.argv[2] ?? 23)
const pitch = Number(process.argv[3] ?? 1)
const numbers = JSON.parse(readFileSync(here(`./numbers/${sid}.json`), 'utf8'))

// 已经打包过、但本机没有原始声音的，直接沿用
const old = JSON.parse(readFileSync(here('../../src/voice/clips.json'), 'utf8'))
const oldPack = readFileSync(here('../../src/voice/clips.bin'))
const packedAt = statSync(here('../../src/voice/clips.bin')).mtimeMs
const packed = (key) => old.voice === sid && old.clips[key] && oldPack.subarray(old.clips[key][0], old.clips[key][0] + old.clips[key][1])

function encode(key) {
  const file = here(`./wav/${sid}/pcm/${key}.pcm`)
  // 上次打包以后没有重新生成过的，不用再压缩一遍
  if (existsSync(file) && !(packed(key) && statSync(file).mtimeMs < packedAt)) {
    const raw = readFileSync(file)
    return toMp3(Float32Array.from({ length: raw.length >> 1 }, (_, i) => raw.readInt16LE(i * 2) / 32767), 24000, 32)
  }
  if (packed(key)) return packed(key)
  if (numbers[key]) return Buffer.from(numbers[key].mp3, 'base64')
  throw new Error(`还没有生成：${key}`)
}

const index = {}
const chunks = []
let at = 0
for (const key of (await listClauses()).keys()) {
  const mp3 = encode(key)
  index[key] = [at, mp3.length]
  chunks.push(mp3)
  at += mp3.length
}
writeFileSync(here('../../src/voice/clips.bin'), Buffer.concat(chunks))
writeFileSync(here('../../src/voice/clips.json'), JSON.stringify({ voice: sid, pitch, clips: index }))
console.log(`${chunks.length} 句，${(at / 1e6).toFixed(1)} MB`)
