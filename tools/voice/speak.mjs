import { readFileSync } from 'node:fs'
import { createAsr, createTts } from './engine.mjs'
import { join, polish } from './sound.mjs'

const RATE = 24000
const tts = createTts(2)
const asr = createAsr(1)

// 用发音比对，忽略声调和同音字（啾啾 = 九九）
const sounds = new Map()
for (const line of readFileSync(new URL('./models/tts/kokoro-multi-lang-v1_1/lexicon-zh.txt', import.meta.url), 'utf8').split('\n')) {
  const [word, ...rest] = line.trim().split(/\s+/)
  if (word.length === 1) sounds.set(word, rest.join('').replace(/[0-9→↓↗↘]/g, ''))
}
const spell = (text) => [...text.replace(/[^\p{Script=Han}]/gu, '')].map((c) => sounds.get(c === '啦' ? '了' : c) ?? c)

function distance(a, b) {
  let row = b.map((_, i) => i + 1)
  row.unshift(0)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}

// 模型会念错的多音字和“一”的变调：换成声调正确的同音字再念
const RESPELL = [
  [/只/g, '支'], [/数一数/g, '属一属'], [/一起数/g, '一起属'], [/得到/g, '德到'],
  [/一(?=[块辆样])/g, '移'], [/一(?=[朵张关节])/g, '亿'],
]
export const respell = (text) => RESPELL.reduce((t, [from, to]) => t.replace(from, to), text)

const silence = { samples: new Float32Array(0), pause: 0.4 }
const hear = (clips) => asr({ samples: join([silence, ...clips.map((samples) => ({ samples, pause: 0.35 }))], RATE), sampleRate: RATE })

/** 听出来的和应该念的差几个音 */
export function check(clips, text) {
  const heard = hear(clips)
  return { heard, errors: distance(spell(heard), spell(respell(text))) }
}

const say = (text, sid, speed) => tts.generate({ text, sid, speed }).samples

/** 一整句直接念 */
export function speakAlone(text, sid, speed) {
  const samples = polish(say(respell(text), sid, speed), RATE)
  return { samples, ...check([samples], text) }
}

export { RATE }
