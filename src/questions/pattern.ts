import sets from '../data/pattern-sets.json'
import { pick, randInt, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export interface PatternItem { emoji: string; name: string }
export interface PatternQuestion {
  sequence: PatternItem[]
  blank: number
  answer: PatternItem
  choices: PatternItem[]
}

const UNITS: Record<Level, number[]> = { 1: [0, 1], 2: [0, 1], 3: [0, 0, 1, 1], 4: [0, 1, 2] }

export function makePattern(level: Level): PatternQuestion {
  const items = shuffle(pick(sets))
  const unit = UNITS[level]
  const length = level === 1 ? 6 : level === 2 ? 6 : level === 3 ? randInt(6, 8) : randInt(6, 8)
  const sequence = Array.from({ length }, (_, i) => items[unit[i % unit.length]])
  // 第 2 级空格在中间，其余在末尾
  const blank = level === 2 ? randInt(2, length - 2) : length - 1
  const answer = sequence[blank]
  const choices = shuffle(level === 1 ? items.slice(0, 2) : items)
  return { sequence, blank, answer, choices }
}

export const patternPrompt = (q: PatternQuestion) =>
  q.blank === q.sequence.length - 1 ? '看一看，小火车的最后一节装什么？' : '看一看，空着的车厢装什么？'

/** 念出规律：ABAB、AABB 或 ABC，念一遍就够听出来 */
export const patternRead = (q: PatternQuestion) => {
  const names = q.sequence.map((i) => i.name)
  return names.slice(0, new Set(names).size === 3 ? 3 : 4).join('，')
}
export const patternHint = (picked: PatternItem) => `${picked.name}不对，从头念一念，再想想。`
export const patternPraise = (q: PatternQuestion) => `答对啦！是${q.answer.name}！小火车出发！`
export const patternReveal = (q: PatternQuestion) => `我们一起念：${patternRead(q)}。|所以是${q.answer.name}，点一点${q.answer.name}。`
