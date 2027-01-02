import { describe, expect, it } from 'vitest'
import type { Level } from '../lib/state'
import { pictureUrl } from '../ui/Picture'
import { splitLanguages } from '../voice/clauses'
import { READING, SENTENCES } from './english-texts'
import { primaryGames } from './index'
import { WORDS, wordsOf } from './words'

/** 用另一套算法核对算式题 */
const calculate = (expr: string) => Number(new Function(`return ${expr.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-')}`)())
const letters = (text: string) => [...text.replace(/\s/g, '')].sort().join('')

describe.each(primaryGames.map(({ id, game }) => [id, game.name, game] as const))('%s %s', (id, name, game) => {
  it.each([1, 2, 3, 4] as Level[])('第 %i 级', (level) => {
    const keys = new Set<string>()
    for (let i = 0; i < 400; i++) {
      const q = game.make(level)
      const at = `${q.ask} ${q.show ?? ''} → ${q.answer}`
      keys.add(q.key)
      expect(`${q.ask}${q.show}${q.why}${q.answer}`, at).not.toMatch(/NaN|Infinity|null/)
      expect(q.why, at).toBeTruthy()
      if ('pictures' in q) for (const e of Object.values(q.pictures ?? {})) expect(pictureUrl(e), at).toBeTruthy()
      if (q.kind === 'choose') {
        expect(q.choices.length, at).toBeGreaterThanOrEqual(3)
        expect(new Set(q.choices).size, at).toBe(q.choices.length)
        expect(q.choices, at).toContain(q.answer)
      } else if (q.kind === 'type') {
        expect(q.answer, at).toMatch(q.dot ? /^\d+(\.\d+)?$/ : /^\d+$/)
        expect(q.answer.length, at).toBeLessThanOrEqual(8)
        const expr = q.show?.match(/^([\d.+−×÷() ]+) = \?$/)?.[1]
        if (expr) expect(calculate(expr), at).toBeCloseTo(Number(q.answer), 6)
      } else if (q.kind === 'match') {
        expect(new Set(q.left).size, at).toBe(q.left.length)
        expect(new Set(q.right).size, at).toBe(q.left.length)
        expect(q.left.map((l) => q.pairs[l]).sort(), at).toEqual([...q.right].sort())
      } else {
        expect(q.parts.join(q.gap), at).not.toBe(q.answer)
        expect(letters(q.parts.join('')), at).toBe(letters(q.answer))
      }
    }
    // 语文和英语句型每级至少 30 题（古诗按首数算），其他至少 8 题
    const least = /chinese|english-2/.test(id) && !/古诗/.test(name) ? 30 : 8
    for (let i = 0; i < 3000 && keys.size < least; i++) keys.add(game.make(level).key)
    expect(keys.size).toBeGreaterThanOrEqual(least)
  })
})

describe.each(Object.keys(WORDS) as (keyof typeof WORDS)[])('%s 英语素材', (grade) => {
  it('单词 80 个，同一级里英文和中文都不重复', () => {
    const lists = WORDS[grade].map(wordsOf)
    expect(new Set(lists.flat().map((w) => w[0])).size).toBe(80)
    for (const list of lists) expect(new Set(list.map((w) => w[1])).size).toBe(20)
    expect(new Set(lists.flat().map((w) => w[1])).size).toBe(80)
  })
  it('句子 24 句，都有中文，不重复', () => {
    const list = SENTENCES[grade].trim().split('\n').map((l) => l.trim().split('|'))
    expect(list).toHaveLength(24)
    expect(list.every((l) => l.length === 2)).toBe(true)
    expect(new Set(list.map((l) => l[1])).size).toBe(24)
  })
  it('短文每级四篇，每篇 4 个问题，格式完整', () => {
    for (const level of READING[grade]) {
      const blocks = level.trim().split(/\n\s*\n/)
      expect(blocks).toHaveLength(4)
      for (const b of blocks) {
        const [, ...asks] = b.trim().split('\n').map((l) => l.trim().split('|'))
        expect(asks).toHaveLength(4)
        for (const a of asks) { expect(a, a[0]).toHaveLength(6); expect(new Set(a.slice(1, 5)).size, a[0]).toBe(4) }
      }
    }
  })
})

it('中英文分开念，单个字母跟着中文', () => {
  expect(splitLanguages('听一听，是哪一个？，ice cream')).toEqual([{ text: '听一听，是哪一个？，', english: false }, { text: 'ice cream', english: true }])
  expect(splitLanguages('x等于12。')).toEqual([{ text: 'x等于12。', english: false }])
  expect(splitLanguages('apple 的意思是“苹果”。').map((p) => p.english)).toEqual([true, false])
})
