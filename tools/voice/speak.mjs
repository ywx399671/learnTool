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
  // 诗句
  [/朝辞/g, '招辞'], [/万重山/g, '万虫山'], [/一行白鹭/g, '亿航白鹭'], [/一日还/g, '移日环'], [/依山尽/g, '依山近'],
  [/门泊/g, '门伯'], [/汗滴/g, '汗低'], [/处处闻/g, '触触闻'], [/落(?=[了下])/g, '洛'],
  [/意欲/g, '意玉'], [/行李/g, '型李'], [/呼作/g, '呼做'], [/万竿斜/g, '万竿鞋'], [/为有/g, '未有'], [/似剪刀/g, '四剪刀'], [/数枝/g, '树枝'], [/解落/g, '姐落'],
  // 新玩法里的多音字
  [/数到/g, '属到'], [/边数/g, '边属'], [/个地数/g, '个地属'], [/长长/g, '常常'], [/最长/g, '最常'], [/长江/g, '常江'], [/长和短/g, '常和短'], [/的长(?=，)/g, '的常'],
  [/种在/g, '众在'], [/种了/g, '众了'], [/种下/g, '众下'], [/种花/g, '众花'], [/背上/g, '贝上'], [/还(?=锁|没|会|是)/g, '孩'],
  [/数空格/g, '属控格'], [/空格/g, '控格'], [/只(?!有)/g, '支'], [/数一数/g, '属一属'], [/一起数/g, '一起属'], [/得到/g, '德到'],
  [/一(?=[块辆样去路位句粒竖架件道段步座])/g, '移'], [/一(?=[朵张关节层幅横棵本把条艘支头根颗顶堆什])/g, '亿'], [/JOJO/g, 'joe joe'],
]
export const respell = (text) => RESPELL.reduce((t, [from, to]) => t.replace(from, to), text.replace(/[《》]/g, ''))

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8').split('\n').map((l) => l.trim().split(/\s+/)[0])
const english = new Set([...read('./lexicon-extra.txt'), ...read('./models/tts/kokoro-multi-lang-v1_1/lexicon-us-en.txt')])
/** 词典里没有的字和词会被模型悄悄跳过，先找出来 */
export const unreadable = (text) => {
  const t = respell(text)
  return [...(t.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => !english.has(w)), ...[...t.replace(/[^\p{Script=Han}]/gu, '')].filter((c) => !sounds.has(c))]
}

const silence = { samples: new Float32Array(0), pause: 0.4 }
const hear = (clips) => asr({ samples: join([silence, ...clips.map((samples) => ({ samples, pause: 0.35 }))], RATE), sampleRate: RATE })

/** 整句都是英文：用美式女声念，按字母比对 */
export const isEnglish = (text) => /^[\x20-\x7e]+$/.test(text)
const ENGLISH_VOICE = 1
const letters = (text) => [...text.toLowerCase().replace(/[^a-z]/g, '')]

/** 听出来的和应该念的差几个音 */
export function check(clips, text) {
  const heard = hear(clips)
  if (isEnglish(text)) {
    // 识别模型的英文拼写不太准，允许差一成半
    const want = letters(text)
    const off = distance(letters(heard), want)
    return { heard, errors: off <= Math.ceil(want.length * 0.15) ? 0 : off }
  }
  // 识别结果可能写回原来的多音字（如“一日还”），两种写法对上一种就算对
  const target = [respell(text).replace('joe joe', '皱皱'), text]
  return { heard, errors: Math.min(...target.map((t) => distance(spell(heard), spell(t)))) }
}

const say = (text, sid, speed) => tts.generate({ text, sid: isEnglish(text) ? ENGLISH_VOICE : sid, speed }).samples

/** 一整句直接念 */
export function speakAlone(text, sid, speed, bare = false) {
  // bare：去掉句尾标点再念，有些句子这样结尾更干净
  const samples = polish(say(respell(bare ? text.replace(/[，。！？.,!?]$/, '') : text), sid, speed), RATE)
  return { samples, ...check([samples], text) }
}

export { RATE }
