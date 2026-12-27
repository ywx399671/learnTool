import { expect, it } from 'vitest'
import counts from '../data/count-items.json'
import patterns from '../data/pattern-sets.json'
import stickers from '../data/stickers.json'
import words from '../data/words.json'
import { pictureUrl } from './Picture'

it('每个物品都有立体图（没有的会退回系统 emoji，见 README）', () => {
  const missing = [...counts, ...patterns.flat(), ...stickers, ...words].map((i) => i.emoji).filter((e) => !pictureUrl(e))
  expect([...new Set(missing)]).toEqual([])
})
