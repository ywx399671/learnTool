import { gzipSync } from 'node:zlib'
import { Mp3Encoder } from '@breezystack/lamejs'

const FRAME = 240 // 10 毫秒

const levels = (samples) => {
  const out = []
  for (let i = 0; i < samples.length; i += FRAME) {
    let e = 0
    const end = Math.min(i + FRAME, samples.length)
    for (let j = i; j < end; j++) e += samples[j] ** 2
    out.push(Math.sqrt(e / (end - i)))
  }
  return out
}

/** 去掉首尾静音，统一响度，两端淡入淡出，避免拼接时有咔哒声 */
export function polish(samples, rate) {
  const rms = levels(samples)
  const loud = Math.max(...rms) * 0.03
  const first = Math.max(0, rms.findIndex((v) => v > loud) - 3)
  const last = Math.min(rms.length, rms.findLastIndex((v) => v > loud) + 7)
  const cut = Float32Array.from(samples.subarray(first * FRAME, last * FRAME))
  const voiced = levels(cut).filter((v) => v > loud * 3)
  const average = Math.sqrt(voiced.reduce((a, v) => a + v * v, 0) / voiced.length)
  const peak = cut.reduce((a, v) => Math.max(a, Math.abs(v)), 0)
  const gain = Math.min(0.13 / average, 0.95 / peak)
  const fadeIn = rate * 0.008, fadeOut = rate * 0.025
  for (let i = 0; i < cut.length; i++) cut[i] *= gain * Math.min(1, i / fadeIn, (cut.length - 1 - i) / fadeOut)
  return cut
}

export function toMp3(samples, rate, kbps = 40) {
  const pcm = Int16Array.from(samples, (v) => Math.max(-1, Math.min(1, v)) * 32767)
  const encoder = new Mp3Encoder(1, rate, kbps)
  const chunks = []
  // 24 kHz 每帧是 576 个采样；按 1152 送进去，某些码率下会输出整段静音
  for (let i = 0; i < pcm.length; i += 576) chunks.push(Buffer.from(encoder.encodeBuffer(pcm.subarray(i, i + 576))))
  chunks.push(Buffer.from(encoder.flush()))
  const mp3 = Buffer.concat(chunks)
  // 静音的 MP3 几乎全是重复内容，压缩后会小很多
  if (gzipSync(mp3).length < mp3.length * 0.15) throw new Error('编码结果是静音')
  return mp3
}

export function join(parts, rate) {
  const total = parts.reduce((n, p) => n + p.samples.length + Math.round(p.pause * rate), 0)
  const out = new Float32Array(total)
  let at = 0
  for (const p of parts) { out.set(p.samples, at); at += p.samples.length + Math.round(p.pause * rate) }
  return out
}
