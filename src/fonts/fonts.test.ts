import { expect, it } from 'vitest'
import hanzi from '../data/hanzi.json'
import magic from '../data/magic.json'
import poems from '../data/poems.json'
import stickers from '../data/stickers.json'
import words from '../data/words.json'
import { allLines } from '../voice/all-lines'
import coverage from './coverage.json'

const screens = import.meta.glob<string>(['../games/*.{ts,tsx}', '../screens/*.tsx', '../ui/*.tsx'], { eager: true, query: '?raw', import: 'default' })

// 少字时运行 node tools/fonts/make.mjs，见 README
const missing = (texts: string[], has: string) => {
  const set = new Set(has)
  return [...new Set(texts.join('').match(/[\u4e00-\u9fff]/g))].filter((c) => !set.has(c))
}

it('古诗、认字和词语用到的字，楷体里都有', () => {
  const texts = [...poems.flatMap((p) => [p.title, p.author, ...p.lines]), JSON.stringify(hanzi), JSON.stringify(magic), ...words.map((w) => w.word)]
  expect(missing(texts, coverage.kai)).toEqual([])
})

it('名称和题目用到的字，标题字体里都有', () => {
  const texts = [...Object.values(screens), ...stickers.map((s) => s.name), ...allLines()]
  expect(missing(texts, coverage.kuaile)).toEqual([])
})
