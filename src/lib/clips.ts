import index from '../voice/clips.json'
import packUrl from '../voice/clips.bin?url'
import { splitClauses } from '../voice/clauses'
import { runningContext } from './audio'

// 所有短句的 MP3 首尾相接存在 clips.bin 里，clips.json 记录每段的 [起点, 长度]
// pitch 大于 1 时放快一点，声音更高更明亮（1.06 约高一个半音）
const pitch = index.pitch
const clips = index.clips as unknown as Record<string, [number, number]>

let pack: Promise<ArrayBuffer | undefined> | undefined
let failed = false
const decoded = new Map<string, Promise<AudioBuffer>>()

async function readPack(): Promise<ArrayBuffer> {
  // 单文件版里是 data: 地址，自己解码，不依赖第三方应用是否允许 fetch
  if (packUrl.startsWith('data:')) {
    const text = atob(packUrl.slice(packUrl.indexOf(',') + 1))
    const bytes = new Uint8Array(text.length)
    for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i)
    return bytes.buffer
  }
  const response = await fetch(packUrl)
  if (!response.ok) throw new Error(`voice pack ${response.status}`)
  return response.arrayBuffer()
}

export function loadClips() {
  pack ??= readPack().then(
    (buffer) => { failed = false; return buffer },
    () => { failed = true; pack = undefined; return undefined },
  )
  return pack
}

export const clipsAvailable = () => !failed && 'AudioContext' in window

function decode(ctx: AudioContext, data: ArrayBuffer, key: string) {
  let buffer = decoded.get(key)
  if (!buffer) {
    const [start, length] = clips[key]
    buffer = ctx.decodeAudioData(data.slice(start, start + length))
    buffer.catch(() => decoded.delete(key))
    decoded.set(key, buffer)
  }
  return buffer
}

export interface Playback { seconds: number; stop: () => void }

/** 把一句话的各段录音排好播放；缺任何一段就返回 undefined，改用系统语音 */
export async function playClips(text: string, stillWanted: () => boolean): Promise<Playback | undefined> {
  const clauses = splitClauses(text)
  if (!clauses.length || !clauses.every((c) => Object.hasOwn(clips, c.key))) return undefined
  try {
    const [ctx, data] = await Promise.all([runningContext(), loadClips()])
    if (!ctx || !data) return undefined
    const buffers = await Promise.all(clauses.map((c) => decode(ctx, data, c.key)))
    if (!stillWanted()) return { seconds: 0, stop: () => {} }
    const begin = ctx.currentTime + 0.03
    let at = begin
    const sources = buffers.map((buffer, i) => {
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.playbackRate.value = pitch
      source.connect(ctx.destination)
      source.start(at)
      at += buffer.duration / pitch + (i < buffers.length - 1 ? clauses[i].pause : 0)
      return source
    })
    return { seconds: at - begin + 0.03, stop: () => sources.forEach((s) => s.stop()) }
  } catch {
    return undefined
  }
}
