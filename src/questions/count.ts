import items from '../data/count-items.json'
import { amount, numeral } from '../lib/chinese'
import { pick, randInt } from '../lib/random'
import type { Level } from '../lib/state'

export type CountItem = (typeof items)[number]

export interface CountQuestion {
  kind: 'count' | 'add' | 'sub'
  item: CountItem
  /** 画面上一共画几个（减法里包括离开的） */
  total: number
  /** 加法：第一组的个数；减法：离开的个数；点数：0 */
  part: number
  answer: number
  choices: number[]
  /** 散开摆放时每个物品的偏移，-1 到 1 */
  jitter: { x: number; y: number; r: number }[]
}

function numberChoices(answer: number, howMany: number, max: number) {
  const lo = Math.max(1, answer - howMany + 1)
  const hi = Math.min(answer, max - howMany + 1)
  const start = randInt(Math.min(lo, hi), Math.max(lo, hi))
  return Array.from({ length: howMany }, (_, i) => start + i)
}

/** 5 岁 数一数：从 3 个数到 10 个，最后一级散开摆 */
export function makeCount(level: Level): CountQuestion {
  const answer = level === 1 ? randInt(3, 6) : level === 2 ? randInt(4, 8) : randInt(5, 10)
  const jitter = level === 4
    ? Array.from({ length: answer }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, r: Math.random() * 2 - 1 }))
    : []
  const choices = numberChoices(answer, level === 1 ? 3 : 4, level === 1 ? 6 : level === 2 ? 8 : 10)
  return { kind: 'count', item: pick(items), total: answer, part: 0, answer, choices, jitter }
}

/** 6 岁 加减法：先 5 以内，再到 10 以内 */
export function makeSum(level: Level): CountQuestion {
  const max = level === 1 ? 5 : level === 2 ? 7 : 10
  const total = randInt(level === 4 ? 6 : 3, max)
  const part = randInt(1, total - 1)
  const kind = Math.random() < 0.5 ? 'add' : 'sub'
  const answer = kind === 'add' ? total : total - part
  return { kind, item: pick(items), total, part, answer, choices: numberChoices(answer, 4, Math.max(max, 5)), jitter: [] }
}

export function countPrompt(q: CountQuestion) {
  const { name, measure, gone } = q.item
  if (q.kind === 'count') return `数一数，有几${measure}${name}？`
  if (q.kind === 'add')
    return `这里有${amount(q.part, measure)}${name}，|又来了${amount(q.total - q.part, measure)}，现在一共有几${measure}？`
  return `这里有${amount(q.total, measure)}${name}，|${gone}${amount(q.part, measure)}，还剩几${measure}？`
}

export const countHint = (picked: number) => `这是${numeral(picked)}。点一点图，数一数。`

export const countSummary = (q: CountQuestion) =>
  `${q.kind === 'sub' ? '还剩下' : '一共有'}${amount(q.answer, q.item.measure)}${q.item.name}`

export const countPraise = (q: CountQuestion) => `答对啦，真棒！|${countSummary(q)}。`
export const countReveal = (q: CountQuestion) => `${countSummary(q)}。|点一点这个数字。`
