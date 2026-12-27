import { expect, it } from 'vitest'
import { allLines } from './all-lines'
import { splitClauses } from './clauses'
import pack from './clips.bin?inline'
import index from './clips.json'

it('按 | 拆成录音，停顿跟着标点走', () => {
  expect(splitClauses('这是香蕉，再找一找。|苹果在哪里呢？').map((c) => c.key)).toEqual(['这是香蕉再找一找', '苹果在哪里呢'])
  expect(splitClauses('一')).toEqual([{ key: '一', text: '一', pause: 0.15 }])
})

it('每一句话都有配音（加了新题目后要重新生成，见 README）', () => {
  const clips = index.clips as Record<string, number[]>
  const missing = allLines().flatMap(splitClauses).map((c) => c.key).filter((k) => !clips[k])
  expect([...new Set(missing)]).toEqual([])
})

it('配音索引和文件大小对得上', () => {
  const ends = Object.values(index.clips as unknown as Record<string, number[]>).map(([start, length]) => start + length)
  expect(Math.max(...ends)).toBe(atob(pack.slice(pack.indexOf(',') + 1)).length)
})
