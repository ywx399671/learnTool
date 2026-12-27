import { describe, expect, it } from 'vitest'
import type { Level } from '../lib/state'
import { countPrompt, makeCount } from './count'
import { makeListen } from './listen'
import { makePattern } from './pattern'
import { fits, makeShapes } from './shapes'

const LEVELS: Level[] = [1, 2, 3, 4]
const many = (fn: () => void) => { for (let i = 0; i < 500; i++) fn() }

describe.each(LEVELS)('第 %i 级', (level) => {
  it('数一数：答案在选项里，画面数量和答案一致', () => many(() => {
    const q = makeCount(level)
    expect(q.choices).toHaveLength(level === 1 ? 3 : 4)
    expect(new Set(q.choices).size).toBe(q.choices.length)
    expect(q.choices).toContain(q.answer)
    expect(Math.min(...q.choices)).toBeGreaterThanOrEqual(1)
    expect(Math.max(...q.choices)).toBeLessThanOrEqual(level <= 2 ? 5 : 10)
    expect(q.answer).toBe(q.kind === 'sub' ? q.total - q.part : q.total)
    if (q.kind !== 'count') {
      expect(q.part).toBeGreaterThan(0)
      expect(q.part).toBeLessThan(q.total)
    }
  }))

  it('形状颜色：每个图形只属于一个盒子，没有空盒子，不混红绿', () => many(() => {
    const q = makeShapes(level)
    for (const p of q.pieces) expect(q.bins.filter((b) => fits(p, b))).toHaveLength(1)
    for (const b of q.bins) expect(q.pieces.some((p) => fits(p, b))).toBe(true)
    const colors = new Set(q.pieces.map((p) => p.color.id))
    expect(colors.has('red') && colors.has('green')).toBe(false)
  }))

  it('听音找图：选项不重复且含答案，最高级都是同类', () => many(() => {
    const q = makeListen(level)
    expect(q.choices).toHaveLength([2, 3, 4, 4][level - 1])
    expect(new Set(q.choices.map((c) => c.emoji)).size).toBe(q.choices.length)
    expect(q.choices).toContain(q.answer)
    if (level === 4) expect(new Set(q.choices.map((c) => c.group)).size).toBe(1)
  }))

  it('找规律：空格前至少有一个完整周期，选项含答案', () => many(() => {
    const q = makePattern(level)
    const period = [2, 2, 4, 3][level - 1]
    expect(q.blank).toBeGreaterThanOrEqual(level === 2 ? 2 : period)
    expect(q.choices).toContain(q.answer)
    expect(q.sequence[q.blank]).toBe(q.answer)
    expect(q.sequence[q.blank - period]).toBe(q.answer)
    expect(q.sequence.length).toBeLessThanOrEqual(8)
  }))
})

it('带量词的 2 读作“两”', () => {
  const item = { emoji: '🍎', name: '苹果', measure: '个', gone: '吃掉了' }
  expect(countPrompt({ kind: 'sub', item, total: 5, part: 2, answer: 3, choices: [], jitter: [] }))
    .toBe('这里有五个苹果，|吃掉了两个，还剩几个？')
})
