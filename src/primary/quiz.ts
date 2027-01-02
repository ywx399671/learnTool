import { pick, randInt, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import { wordsOf } from './words'

/** 小学的题都写成文字：选一个、填一个数，或者按顺序排好 */
interface Base {
  key: string
  ask: string
  /** 题目下面放大的算式、词语或诗句 */
  show?: string
  clock?: [hour: number, minute: number]
  /** 要听的英语；听不清时可以点开 cover 看文字 */
  listen?: string
  cover?: string
  /** 阅读题的短文 */
  passage?: string
  answer: string
  /** 答完以后的讲解 */
  why: string
  hint: string
}
export type Quiz = Base & (
  | { kind: 'choose'; choices: string[]; pictures?: Record<string, string> }
  | { kind: 'type'; dot: boolean }
  | { kind: 'order'; parts: string[]; gap: string }
  /** 左右配对；picture 有值时右边显示图片 */
  | { kind: 'match'; left: string[]; right: string[]; pairs: Record<string, string>; pictures?: Record<string, string> }
)
export type Make = (level: Level) => Quiz

export interface PrimaryGame {
  name: string
  /** 小摊玩具上写的字，用标题字体，要短 */
  icon: string
  skill: string
  home: string
  make: Make
}

type Extra = Pick<Base, 'show' | 'clock' | 'listen' | 'cover' | 'passage'> & { hint?: string }
const HINT = '不对，再想一想。'
const keyOf = (ask: string, x: Extra) => [ask, x.show, x.clock?.join(':'), x.listen, x.passage?.slice(0, 30)].filter(Boolean).join('#')

export function choose(ask: string, answer: string | number, others: (string | number)[], why: string, x: Extra & { pictures?: Record<string, string> } = {}): Quiz {
  const right = String(answer)
  const wrong = [...new Set(others.map(String))].filter((o) => o !== right).slice(0, 3)
  return { kind: 'choose', key: `${keyOf(ask, x)}#${right}`, ask, answer: right, choices: shuffle([right, ...wrong]), why, hint: HINT, ...x }
}

/** 浮点数算完要修一下尾巴 */
export const tidy = (n: number) => Number(n.toFixed(6))

export function fill(ask: string, answer: number, why: string, x: Extra & { dot?: boolean } = {}): Quiz {
  const { dot = false, ...rest } = x
  return { kind: 'type', key: keyOf(ask, x), ask, answer: String(tidy(answer)), dot, why, hint: '不对，再算一算。', ...rest }
}

/** 算式题：show 就是算式，讲解里补上得数 */
export const sum = (expr: string, answer: number, tip = '', dot = false) =>
  fill('算一算', answer, `${expr} = ${tidy(answer)}${tip && `。${tip}`}`, { show: `${expr} = ?`, dot })

export function order(ask: string, parts: string[], why: string, gap = '', x: Extra = {}): Quiz {
  let mixed = shuffle(parts)
  for (let i = 0; i < 20 && mixed.join(gap) === parts.join(gap); i++) mixed = shuffle(parts)
  return { kind: 'order', key: `${ask}#${parts.join(gap)}`, ask, answer: parts.join(gap), parts: mixed, gap, why, hint: '顺序不对，读一读再排。', ...x }
}

/** 数字题的干扰项：相邻的和差十的，不出现负数 */
export const near = (n: number, step = 1) => shuffle([n + step, n - step, n + 2 * step, n + 10 * step, n - 2 * step].filter((v) => v >= 0).map(tidy))

/** 四级各用各的出题办法 */
export const byLevel = (...makes: (() => Quiz)[]): Make => (level) => makes[level - 1]()

const rows = (text: string) => text.trim().split('\n').map((l) => l.trim()).filter(Boolean)

/** 题库：一行一题，写成“题目|答案|干扰|干扰|干扰|讲解”；题目里的 // 后面是放大显示的部分 */
export function bank(text: string): Bank {
  const list = rows(text).map((l) => l.split('|'))
  const bad = list.find((c) => c.length < 5 || c.some((s) => !s))
  if (bad) throw new Error(`题库格式不对：${bad.join('|')}`)
  const make = () => {
    const cells = pick(list)
    const [ask, show] = cells[0].split('//')
    return choose(ask, cells[1], cells.slice(2, -1), cells[cells.length - 1], show ? { show } : {})
  }
  return Object.assign(make, { size: list.length })
}

/** 排句子：一行一句，词之间用 / 隔开，只收只有一种排法的句子 */
export const sentences = (ask: string, text: string, gap = '') => {
  const list = rows(text)
  return sized(() => { const parts = pick(list).split('/'); return order(ask, parts, parts.join(gap), gap) }, list.length)
}

export type Bank = (() => Quiz) & { size: number }
export const sized = (make: () => Quiz, size: number): Bank => Object.assign(() => make(), { size })
/** 几个题库合成一级，题多的多出 */
export const mix = (...banks: Bank[]): Bank => {
  const total = banks.reduce((n, b) => n + b.size, 0)
  return sized(() => { let at = Math.random() * total; return banks.find((b) => (at -= b.size) < 0)!() }, total)
}
/** 一句英语配一句中文，写成“英文|中文”，两个方向都考 */
export const phrases = (text: string, ask = '这句话是什么意思？'): Bank => {
  const list = rows(text).map((l) => l.split('|'))
  return sized(() => {
    const [en, zh] = pick(list)
    const others = shuffle(list.filter((l) => l[0] !== en))
    return Math.random() < 0.5
      ? choose(ask, zh, others.map((l) => l[1]), `${en} 是“${zh}”。`, { show: en })
      : choose(`“${zh}”用英语怎么说？`, en, others.map((l) => l[0]), `${en} 是“${zh}”。`)
  }, list.length * 2)
}
/** 一问一答，写成“问|答|类别|讲解”；干扰项取自别的类别，不会碰巧也对 */
export const answers = (text: string): Bank => {
  const list = rows(text).map((l) => l.split('|'))
  return sized(() => {
    const [q, a, kind, why] = pick(list)
    return choose('怎么回答？', a, shuffle(list.filter((l) => l[2] !== kind)).map((l) => l[1]), why, { show: q })
  }, list.length)
}
/** 分类题，写成“句子|类别|讲解”；讲解不写就用这一类的说明 */
export const classify = (ask: string, kinds: Record<string, string>, text: string): Bank => {
  const list = rows(text).map((l) => l.split('|'))
  const bad = list.find((l) => !(l[1] in kinds))
  if (bad) throw new Error(`没有这个类别：${bad.join('|')}`)
  return sized(() => { const [show, kind, why] = pick(list); return choose(ask, kind, shuffle(Object.keys(kinds)), why ?? kinds[kind], { show }) }, list.length)
}
/** 给前一半，选后一半，写成“前|后|讲解”；干扰项是别的后一半，优先长短差不多的 */
export const complete = (ask: string, text: string): Bank => {
  const list = rows(text).map((l) => l.split('|'))
  return sized(() => {
    const [show, right, why] = pick(list)
    const others = shuffle([...new Set(list.map((l) => l[1]))].filter((o) => o !== right)).sort((x, y) => Math.abs(x.length - right.length) - Math.abs(y.length - right.length))
    return choose(ask, right, shuffle(others.slice(0, 5)), why ?? `${show}，${right}`, { show })
  }, list.length)
}

/** 成对的词：给一个，选另一个；干扰项来自别的词对 */
export const pairs = (ask: (word: string) => string, text: string, why: (a: string, b: string) => string) => {
  const list = text.trim().split(/\s+/).map((p) => p.split(':'))
  return sized(() => {
    const pair = pick(list)
    const [from, to] = shuffle(pair)
    const others = shuffle(list.filter((p) => p !== pair)).map((p) => pick(p))
    return choose(ask(from), to, others, why(pair[0], pair[1]))
  }, list.length * 2)
}

/** 英语单词。看词选意思、看意思选词，后两级再补字母 */
export const vocabulary = (...levels: string[]): Make => {
  const lists = levels.map(wordsOf)
  return (level) => {
    const list = lists[level - 1]
    const word = pick(list)
    const [en, zh] = word
    const others = shuffle(list.filter((w) => w !== word))
    const why = `${en} 的意思是“${zh}”。`
    const way = randInt(1, level > 2 ? 3 : 2)
    if (way === 1) return choose('这个单词是什么意思？', zh, others.map((w) => w[1]), why, { show: en })
    if (way === 2) return choose(`“${zh}”用英语怎么说？`, en, others.map((w) => w[0]), why)
    const spots = [...en].flatMap((c, i) => (i > 0 && /[a-z]/.test(c) ? [i] : []))
    const at = pick(spots)
    const vowel = 'aeiou'.includes(en[at])
    const letters = shuffle([...(vowel ? 'aeiou' : 'bcdfghklmnprstvwy')])
    return choose(`“${zh}”缺了哪个字母？`, en[at], letters, `${zh}：${en}`, { show: `${en.slice(0, at)}_${en.slice(at + 1)}` })
  }
}

/** 古诗，写成“题目|作者|第一句/第二句/第三句/第四句”。接下一句 → 补字 → 认出处 → 排整首 */
export const poems = (text: string): Make => {
  const list = rows(text).map((l) => { const [title, author, body] = l.split('|'); return { title, author, lines: body.split('/') } })
  return (level) => {
    const poem = pick(list)
    const { title, author, lines } = poem
    const i = randInt(0, 3)
    const from = `${author}《${title}》`
    const length = lines[0].length
    const elsewhere = shuffle(list.filter((p) => p !== poem && p.lines[0].length === length).flatMap((p) => p.lines))
    if (level === 1) {
      const k = Math.min(i, 2)
      const same = shuffle(lines.filter((_, n) => n !== k && n !== k + 1))
      return choose('下一句是什么？', lines[k + 1], [...same, ...elsewhere, ...list.filter((p) => p !== poem).flatMap((p) => p.lines)], `${lines[k]}，${lines[k + 1]}。${from}`, { show: lines[k] })
    }
    if (level === 2) {
      const at = randInt(1, length - 1)
      const right = lines[i][at]
      const others = shuffle([...lines.join('')]).filter((c) => !lines[i].includes(c))
      return choose('空着的是哪个字？', right, others, `${lines[i]}。${from}`, { show: `${lines[i].slice(0, at)}＿${lines[i].slice(at + 1)}` })
    }
    if (level === 3) return choose('这句诗出自哪一首？', from, shuffle(list.filter((p) => p !== poem)).map((p) => `${p.author}《${p.title}》`), `${lines[i]}。${from}`, { show: lines[i] })
    return { ...order(`把《${title}》排整齐`, lines, from, '\n') }
  }
}

/** 数列：找到规律，填出空着的数 */
export function series(list: number[], why: string, blank = randInt(1, list.length - 1)): Quiz {
  const answer = list[blank]
  return fill('找一找规律，问号是几？', answer, `${why} 问号是 ${answer}。`, { show: list.map((n, i) => (i === blank ? '?' : n)).join('，') })
}
export const steps = (start: number, step: number, n = 5) => Array.from({ length: n }, (_, i) => start + i * step)

/** 念出来时把符号换成话。小学的台词还没有配音，都走系统语音 */
export const spoken = (text: string) => text
  .replace(/(\d+)\/(\d+)/g, '$2分之$1').replace(/ \+ /g, '加').replace(/ [−-] /g, '减').replace(/ × /g, '乘').replace(/ ÷ /g, '除以')
  .replace(/ = \?/g, '等于几').replace(/ = /g, '等于').replace(/[＿_□]/g, '什么').replace(/\n/g, '，')
