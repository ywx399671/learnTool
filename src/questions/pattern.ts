import sets from '../data/pattern-sets.json'
import { pick, randInt, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export interface PatternItem { emoji: string; name: string }
export interface PatternQuestion {
  sequence: PatternItem[]
  blank: number
  /** 重复单元的长度 */
  unit: number
  answer: PatternItem
  choices: PatternItem[]
}

const UNITS: Record<Level, number[]> = { 1: [0, 0, 1, 1], 2: [0, 1, 2], 3: [0, 1, 1], 4: [0, 1, 2] }

export function makePattern(level: Level): PatternQuestion {
  const items = shuffle(pick(sets))
  const unit = UNITS[level]
  const length = randInt(6, 8)
  const sequence = Array.from({ length }, (_, i) => items[unit[i % unit.length]])
  // 第 4 级空格在中间，其余在末尾
  const blank = level === 4 ? randInt(3, length - 2) : length - 1
  const answer = sequence[blank]
  const choices = shuffle(items)
  return { sequence, blank, unit: unit.length, answer, choices }
}

export const patternPrompt = (q: PatternQuestion) =>
  q.blank === q.sequence.length - 1 ? '看一看，小火车的最后一节装什么？' : '看一看，空着的车厢装什么？'

/** 念出一个完整的重复单元，听一遍就能发现规律 */
export const patternRead = (q: PatternQuestion) => q.sequence.slice(0, q.unit).map((i) => i.name).join('，')
export const patternHint = (picked: PatternItem) => `${picked.name}不对，从头念一念，再想想。`
export const patternPraise = (q: PatternQuestion) => `答对啦！是${q.answer.name}！小火车出发！`
export const patternReveal = (q: PatternQuestion) => `我们一起念：${patternRead(q)}。|所以是${q.answer.name}，点一点${q.answer.name}。`
