import { describe, expect, it, vi } from 'vitest'
import english from '../data/english.json'
import magic from '../data/magic.json'
import poems from '../data/poems.json'
import stories from '../data/stories.json'
import { pictureUrl } from '../ui/Picture'
import type { Level } from '../lib/state'
import { allLines } from '../voice/all-lines'
import { splitClauses } from '../voice/clauses'
import { makeBond } from './bond'
import { makeCompare } from './compare'
import { countHint, countPraise, countPrompt, countReveal, makeCount, makeSum } from './count'
import { makeColors, makeLetters, makeSentences, makeSizes, makeSpell, makeWords } from './english'
import { GONE_ASK, GONE_HINT, GONE_LOOK, gonePraise, goneReveal, makeGone } from './gone'
import { makeHanzi } from './hanzi'
import { listenHint, listenPraise, listenPrompt, listenReveal, makeListen } from './listen'
import { makeLine } from './line'
import { makeMagic } from './magic'
import { makeMatrix } from './matrix'
import { makeOdd } from './odd'
import { makePath, move, PATH_KEY_PROMPT, PATH_PROMPT, shortest } from './path'
import { makePattern, patternHint, patternPraise, patternPrompt, patternReveal } from './pattern'
import type { Face, PickQuestion } from './pick'
import { makePoemRound, poemsFor } from './poem'
import { fits, makeShapes } from './shapes'
import { makeStoryRound } from './story'
import { countSolutions, makeSudoku } from './sudoku'

// 每项都要反复出题，电脑忙的时候会超过默认的 5 秒
vi.setConfig({ testTimeout: 20_000 })

const LEVELS: Level[] = [1, 2, 3, 4]
const many = (fn: () => void) => { for (let i = 0; i < 300; i++) fn() }

// 出的每道题，要念的每一句都必须在配音清单里
const known = new Set(allLines().flatMap(splitClauses).map((c) => c.key))
const spoken = (...lines: string[]) => {
  for (const line of lines) for (const c of splitClauses(line)) if (!known.has(c.key)) throw new Error(`配音清单里没有：${c.key}`)
}
const pictures = (f: Face) => (f.kind === 'picture' || f.kind === 'group' || f.kind === 'place' || f.kind === 'sized' || f.kind === 'spot' || f.kind === 'heap' ? [f.emoji] : f.kind === 'pair' ? f.emojis : [])

function checkPick(q: PickQuestion) {
  const ids = q.choices.map((c) => c.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.filter((id) => id === q.answer)).toHaveLength(1)
  expect(new Set(q.choices.map((c) => JSON.stringify(c.face))).size).toBe(ids.length)
  spoken(q.prompt, q.praise, q.reveal, ...q.choices.flatMap((c) => [c.hint, c.listen ?? '']))
  for (const c of q.choices) for (const e of pictures(c.face)) expect(pictureUrl(e), e).toBeTruthy()
  if (q.stage && 'emoji' in q.stage) expect(pictureUrl(q.stage.emoji), q.stage.emoji).toBeTruthy()
}

describe.each(LEVELS)('第 %i 级', (level) => {
  it('数一数：从 3 个数起，答案在选项里', () => many(() => {
    const q = makeCount(level)
    expect(q.choices).toHaveLength(level === 1 ? 3 : 4)
    expect(q.choices).toContain(q.answer)
    expect(q.answer).toBeGreaterThanOrEqual(3)
    expect(Math.max(...q.choices)).toBeLessThanOrEqual(10)
    spoken(countPrompt(q), countPraise(q), countReveal(q), ...q.choices.map(countHint))
  }))

  it('加减法：两部分都不为 0，结果对得上', () => many(() => {
    const q = makeSum(level)
    expect(q.part).toBeGreaterThan(0)
    expect(q.part).toBeLessThan(q.total)
    expect(q.answer).toBe(q.kind === 'sub' ? q.total - q.part : q.total)
    expect(q.choices).toContain(q.answer)
    expect(Math.min(...q.choices)).toBeGreaterThanOrEqual(1)
    expect(Math.max(...q.choices)).toBeLessThanOrEqual(10)
    spoken(countPrompt(q), countPraise(q), countReveal(q), ...q.choices.map(countHint))
  }))

  it('形状颜色：每个图形只属于一个盒子，没有空盒子，不混红绿', () => many(() => {
    const q = makeShapes(level)
    for (const p of q.pieces) expect(q.bins.filter((b) => fits(p, b))).toHaveLength(1)
    for (const b of q.bins) expect(q.pieces.some((p) => fits(p, b))).toBe(true)
    const colors = new Set(q.pieces.map((p) => p.color.id))
    expect(colors.has('red') && colors.has('green')).toBe(false)
  }))

  it('听音找图：选项不重复且含答案，后两级都是同类', () => many(() => {
    const q = makeListen(level)
    expect(q.choices).toHaveLength([3, 4, 4, 6][level - 1])
    expect(new Set(q.choices.map((c) => c.emoji)).size).toBe(q.choices.length)
    expect(q.choices).toContain(q.answer)
    if (level >= 3) expect(new Set(q.choices.map((c) => c.group)).size).toBe(1)
    spoken(listenPrompt(q), listenPraise(q), listenReveal(q), ...q.choices.map((c) => listenHint(q, c)))
  }))

  it('找规律：空格前至少有一个完整周期', () => many(() => {
    const q = makePattern(level)
    expect(q.blank).toBeGreaterThanOrEqual(q.unit)
    expect(q.sequence[q.blank]).toBe(q.answer)
    expect(q.sequence[q.blank - q.unit]).toBe(q.answer)
    expect(q.choices).toContain(q.answer)
    expect(q.sequence.length).toBeLessThanOrEqual(8)
    spoken(patternPrompt(q), patternPraise(q), patternReveal(q), ...q.choices.map(patternHint))
  }))

  it('选择类游戏：答案唯一、图片齐全、台词都有配音', () => many(() => {
    for (const make of [makeOdd, makeWords, makeColors, makeBond, makeMatrix, makeHanzi, makeLetters, makeSentences, makeCompare, makeSizes, makeLine, makeMagic, makeSpell]) checkPick(make(level))
  }))

  it('找不同：只有一个和别的不同类', () => many(() => {
    expect(makeOdd(level).choices).toHaveLength(level + 2)
  }))

  it('凑一凑：空格数就是答案', () => many(() => {
    const q = makeBond(level)
    if (q.stage?.kind !== 'frame') throw new Error('没有格子')
    expect(String(q.stage.total - q.stage.filled)).toBe(q.answer)
  }))

  it('图形推理：答案同时符合横排颜色和竖列形状', () => many(() => {
    const q = makeMatrix(level)
    if (q.stage?.kind !== 'matrix') throw new Error('没有图形')
    const { cols, cells } = q.stage
    const blank = cells.indexOf(null)
    const face = q.choices.find((c) => c.id === q.answer)!.face
    if (face.kind !== 'shape') throw new Error('选项不是图形')
    cells.forEach((c, i) => {
      if (!c) return
      if (Math.floor(i / cols) === Math.floor(blank / cols)) expect(c.hex).toBe(face.hex)
      if (i % cols === blank % cols) expect(c.shape).toBe(face.shape)
    })
  }))

  it('比一比：数量各不相同，答案是最多或最少的一堆', () => many(() => {
    const q = makeCompare(level)
    if (level > 2) return
    const amounts = q.choices.map((c) => (c.face.kind === 'heap' ? c.face.n : 0))
    expect(Math.min(...amounts)).toBeGreaterThan(0)
    expect(Number(q.answer)).toBe(q.prompt.includes('最多') ? Math.max(...amounts) : Math.min(...amounts))
  }))

  it('谁不见了：少的正好是答案，其他选项都没出现过', () => many(() => {
    const q = makeGone(level)
    expect(q.shown).toHaveLength(level + 2)
    expect([...q.left, q.answer].map((w) => w.word).sort()).toEqual(q.shown.map((w) => w.word).sort())
    expect(q.choices.filter((w) => q.shown.includes(w))).toEqual([q.answer])
    spoken(GONE_LOOK, GONE_ASK, GONE_HINT, gonePraise(q), goneReveal(q))
  }))

  it('数字火车：每节变化一样，只有答案能放进去', () => many(() => {
    const q = makeLine(level)
    if (q.stage?.kind !== 'numbers') throw new Error('没有火车')
    const cars = q.stage.cells.map((n) => n ?? Number(q.answer))
    const step = cars[1] - cars[0]
    cars.forEach((n, i) => expect(n).toBe(cars[0] + step * i))
    expect(Math.min(...cars, ...q.choices.map((c) => Number(c.id)))).toBeGreaterThan(0)
    expect(q.choices).toHaveLength(level === 1 ? 3 : 4)
  }))

  it('箭头指路：给出的走法能走到，而且是最短的', () => many(() => {
    const q = makePath(level)
    let at = q.start
    const been = [at]
    for (const dir of q.best) {
      const next = move(q, at, dir)
      if (next === null) throw new Error('走不过去')
      at = next
      been.push(at)
    }
    expect(at).toBe(q.goal)
    expect(been.indexOf(q.goal)).toBe(been.length - 1)
    if (q.key === undefined) expect(shortest(q, q.start, q.goal)).toHaveLength(q.best.length)
    else expect(been).toContain(q.key)
    expect(new Set([q.start, q.goal, ...(q.key === undefined ? [] : [q.key]), ...q.trees]).size).toBe(q.trees.length + (q.key === undefined ? 2 : 3))
    spoken(q.key === undefined ? PATH_PROMPT : PATH_KEY_PROMPT)
  }))

  it('大小形状：不会同时出现红色和绿色', () => many(() => {
    const colors = new Set(makeSizes(level).choices.flatMap((c) => (c.face.kind === 'shape' ? [c.face.hex] : [])))
    const hex = (en: string) => english.colors.find((c) => c.en === en)!.hex
    expect(colors.has(hex('red')) && colors.has(hex('green'))).toBe(false)
  }))

  it('图案数独：横竖不重复，只有一种填法', () => { for (let i = 0; i < 60; i++) {
    const q = makeSudoku(level)
    const lines = Array.from({ length: q.size }, (_, r) => [
      q.solution.slice(r * q.size, (r + 1) * q.size), q.solution.filter((_, k) => k % q.size === r),
    ]).flat()
    for (const line of lines) expect(new Set(line).size).toBe(q.size)
    expect(q.given).toContain(false)
    expect(countSolutions(q.size, q.solution.map((v, k) => (q.given[k] ? v : null)))).toBe(1)
    expect(new Set(q.emojis).size).toBe(q.size)
  } })
})

describe('古诗', () => {
  it('中班、大班各 10 首，每首 4 句，图片齐全', () => {
    expect(poemsFor(5)).toHaveLength(10)
    expect(poemsFor(6)).toHaveLength(10)
    for (const p of poems) {
      expect(p.lines).toHaveLength(4)
      expect(p.asks).toHaveLength(p.age === 5 ? 2 : 1)
      for (const e of [...p.scene, ...p.asks.flatMap((a) => [a.answer, ...a.others])]) expect(pictureUrl(e), e).toBeTruthy()
    }
  })
  it('一关一首诗：先读再练，按顺序换诗', () => many(() => {
    for (const age of [5, 6]) for (let rounds = 0; rounds < 11; rounds++) {
      const round = makePoemRound(age, rounds)
      expect(round.map((q) => q.kind)).toEqual(age === 5 ? ['read', 'pick', 'pick', 'pick', 'pick'] : ['read', 'pick', 'pick', 'pick', 'order'])
      expect(round[0].key).toBe(`${poemsFor(age)[rounds % 10].id}-read`)
      for (const q of round) if (q.kind === 'pick') checkPick(q)
    }
  }))
})

describe('听故事', () => {
  it('每个故事 5 段、4 道题，图片齐全，答案就在那一段的画面里', () => {
    for (const s of stories) {
      expect(s.pages).toHaveLength(5)
      expect(s.asks).toHaveLength(4)
      for (const p of s.pages) expect(new Set(p.pics).size).toBe(p.pics.length)
      for (const e of [...s.pages.flatMap((p) => p.pics), ...s.asks.flatMap((a) => [a.answer, ...a.others])]) expect(pictureUrl(e), e).toBeTruthy()
      for (const a of s.asks) expect(s.pages[a.page].pics, a.text).toContain(a.answer)
    }
  })
  it('一关一个故事，按顺序换', () => many(() => {
    for (let rounds = 0; rounds < 9; rounds++) {
      const round = makeStoryRound(rounds)
      expect(round.map((q) => q.kind)).toEqual(['read', 'pick', 'pick', 'pick', 'pick'])
      expect(round[0].key).toBe(`${stories[rounds % stories.length].id}-read`)
      for (const q of round) if (q.kind === 'pick') checkPick(q)
    }
  }))
})

describe('汉字魔法', () => {
  it('同一个字只在一组反义词里，合成的字不重复', () => {
    const chars = magic.opposites.flat().map(([c]) => c)
    expect(new Set(chars).size).toBe(chars.length)
    expect(new Set(magic.builds.map((b) => b.char)).size).toBe(magic.builds.length)
  })
})
