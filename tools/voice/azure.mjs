// 微软云语音合成。密钥和区域只放在 azure-key.txt（不进 git），不要写进代码
import { readFileSync } from 'node:fs'

export const RATE = 24000

export function readKey() {
  let text = ''
  try { text = readFileSync(new URL('./azure-key.txt', import.meta.url), 'utf8') } catch { /* 当作没填 */ }
  const value = (name) => text.match(new RegExp(`^\\uFEFF?\\s*${name}\\s*[=＝:：]\\s*(\\S*)\\s*$`, 'm'))?.[1] ?? ''
  const key = value('密钥')
  const region = value('区域').toLowerCase()
  if (!key || !region) throw new Error('还没填完整：请在 tools/voice/azure-key.txt 里填好密钥和区域并保存')
  if (!/^[a-z0-9]+$/i.test(key)) throw new Error('密钥格式不对，应该只有字母和数字')
  if (!/^[a-z0-9]+$/.test(region)) throw new Error('区域格式不对，应该是 southeastasia 这样的英文，不要填中文名称或网址')
  return { key, region }
}

const escape = (s) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`)

export function ssml(text, { voice, style, degree = 1, rate = 0, pitch = 0 }) {
  const spoken = `<prosody rate="${rate}%" pitch="${pitch}%">${escape(text)}</prosody>`
  const styled = style ? `<mstts:express-as style="${style}" styledegree="${degree}">${spoken}</mstts:express-as>` : spoken
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="zh-CN"><voice name="${voice}">${styled}</voice></speak>`
}

const REASONS = {
  400: '请求内容有误，可能是这个区域没有这个音色',
  401: '密钥不对，或密钥和区域对不上',
  403: '密钥没有权限，或免费额度用完了',
  429: '请求太快或免费额度用完了',
}

/** 合成一句，返回 24 kHz 单声道采样。免费层限速，遇到 429 会等一会儿再试 */
export async function speak(text, options) {
  const { key, region } = options
  const url = process.env.AZURE_URL ?? `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'raw-24khz-16bit-mono-pcm',
        'User-Agent': 'voice-tool',
      },
      body: ssml(text, options),
      signal: AbortSignal.timeout(30_000),
    })
    if ((response.status === 429 || response.status >= 500) && attempt < 4) {
      await response.arrayBuffer()
      await new Promise((r) => setTimeout(r, (Number(response.headers.get('retry-after')) || 10 * (attempt + 1)) * 1000))
      continue
    }
    if (!response.ok) throw new Error(`${REASONS[response.status] ?? '接口返回了错误'}（${response.status} ${(await response.text()).slice(0, 200)}）`)
    const pcm = Buffer.from(await response.arrayBuffer())
    if (pcm.length < RATE * 0.2) throw new Error('没有收到声音')
    return Float32Array.from({ length: pcm.length >> 1 }, (_, i) => pcm.readInt16LE(i * 2) / 32768)
  }
}
