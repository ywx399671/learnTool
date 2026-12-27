// 豆包语音合成 2.0。API Key 只放在 doubao-key.txt（不进 git），不要写进代码
import { randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'

const URL_ = process.env.DOUBAO_URL ?? 'https://openspeech.bytedance.com/api/v3/tts/unidirectional'
export const RATE = 24000

export function readKey() {
  let key = ''
  try { key = readFileSync(new URL('./doubao-key.txt', import.meta.url), 'utf8').replace(/^\uFEFF/, '').trim() } catch { /* 当作没填 */ }
  if (!key) throw new Error('还没有填 API Key：请粘贴到 tools/voice/doubao-key.txt 并保存')
  if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('doubao-key.txt 里应该只有 API Key 一行，不要有中文、空格或换行')
  return key
}

/** 返回内容是一串首尾相接的 JSON，文档没说怎么分隔，所以按括号配对来拆 */
export function splitJson(text) {
  const out = []
  let depth = 0, start = 0, quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) { if (c === '\\') i++; else if (c === '"') quoted = false }
    else if (c === '"') quoted = true
    else if (c === '{') { if (depth++ === 0) start = i }
    else if (c === '}' && --depth === 0) out.push(JSON.parse(text.slice(start, i + 1)))
  }
  return out
}

function explain(code, message, status) {
  const m = String(message ?? '')
  if (status === 401 || status === 403 || /api.?key|unauthorized|authenticat/i.test(m)) return 'API Key 不对，或不属于开通服务的那个项目'
  if (/access denied|permission|not granted/i.test(m)) return '这个账号还没开通语音合成 2.0，或这个音色没有权限'
  if (/quota|balance|overdue/i.test(m)) return '额度用完、欠费，或同时请求太多'
  return '接口返回了错误'
}

/** 合成一句，返回 24 kHz 单声道采样 */
export async function speak(text, { key, speaker, style, speechRate = 0 }) {
  const response = await fetch(URL_, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Api-Key': key, 'X-Api-Resource-Id': 'seed-tts-2.0', 'X-Api-Request-Id': randomUUID() },
    body: JSON.stringify({
      req_params: {
        text, speaker,
        audio_params: { format: 'pcm', sample_rate: RATE, speech_rate: speechRate },
        ...(style && { context_texts: [style] }),
      },
    }),
    signal: AbortSignal.timeout(30_000),
  })
  const body = await response.text()
  const parts = splitJson(body)
  const bad = parts.map((p) => p.header ?? p).find((p) => p.code !== 0 && p.code !== 20000000)
  if (bad || !response.ok) throw new Error(`${explain(bad?.code, bad?.message, response.status)}（${response.status} ${bad?.code ?? ''} ${bad?.message ?? ''}）`)
  const pcm = Buffer.concat(parts.filter((p) => p.data).map((p) => Buffer.from(p.data, 'base64')))
  if (pcm.length < RATE * 0.2) throw new Error('没有收到声音')
  return Float32Array.from({ length: pcm.length >> 1 }, (_, i) => pcm.readInt16LE(i * 2) / 32768)
}
