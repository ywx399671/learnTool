import items from '../data/count-items.json'
import data from '../data/shapes.json'
import words from '../data/words.json'
import { numeral } from '../lib/chinese'
import { pick, randInt, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { Face, PickQuestion } from './pick'

const RIGHT = '答对啦，真棒！'
const COUNT_HINT = '数一数，再比一比。'
const LOOK_HINT = '再仔细比一比。'
const LIT = '亮起来的就是它，点一点。'

type End = 'most' | 'least'
const heapPrompt = (name: string, end: End) => `哪一堆${name}${end === 'most' ? '最多' : '最少'}？`
const HEAP_DONE = { most: '这一堆最多。', least: '这一堆最少。' }

const SIZED = ['🐱', '🐶', '🐰', '🐘', '🍎', '🎈']
const nameOf = (emoji: string) => words.find((w) => w.emoji === emoji)!.word
// 每种比法都有两头：最大和最小，最长和最短，最高和最矮
const MEASURES = [
  { what: 'ribbon', ask: ['哪一条彩带最长？', '哪一条彩带最短？'], done: ['这一条最长。', '这一条最短。'] },
  { what: 'tower', ask: ['哪一座塔最高？', '哪一座塔最矮？'], done: ['这一座最高。', '这一座最矮。'] },
] as const
const sizedPrompt = (emoji: string, big: boolean) => `哪一个${nameOf(emoji)}${big ? '最大' : '最小'}？`
const SIZED_DONE = ['这一个最大。', '这一个最小。']

const SIDE = { left: '左', right: '右' }
type Side = keyof typeof SIDE
const spotPrompt = (side: Side, n: number) => `从${SIDE[side]}边数，排第${numeral(n)}的是谁？`
const spotDone = (side: Side, n: number) => `从${SIDE[side]}边数，它排第${numeral(n)}。`
const spotHint = (side: Side) => `从${SIDE[side]}边开始，一个一个地数。`
const ANIMALS = ['🐱', '🐶', '🐰', '🐯', '🐘', '🐵', '🐷', '🐸', '🐼', '🦊']

/** 两堆或三堆比多少 */
function heaps(level: 1 | 2): PickQuestion {
  const item = pick(items)
  const end: End = level === 1 || Math.random() < 0.5 ? 'most' : 'least'
  let amounts: number[]
  if (level === 1) {
    const few = randInt(1, 4)
    amounts = [few, few + randInt(2, 4)]
  } else amounts = sample([2, 3, 4, 5, 6, 7, 8, 9], 3)
  const answer = String(end === 'most' ? Math.max(...amounts) : Math.min(...amounts))
  return {
    key: `${item.name}${end}${[...amounts].sort().join('-')}`,
    prompt: heapPrompt(item.name, end), praise: `${RIGHT}|${HEAP_DONE[end]}`, reveal: LIT, answer,
    choices: shuffle(amounts).map((n) => ({ id: String(n), label: `${n}${item.measure}${item.name}`, face: { kind: 'heap', emoji: item.emoji, n }, hint: COUNT_HINT })),
  }
}

/** 三个东西比长短、高矮、大小 */
function measures(): PickQuestion {
  const what = pick(['ribbon', 'tower', 'sized'] as const)
  const first = Math.random() < 0.5
  const ranks = [1, 2, 3]
  const answer = first ? '3' : '1'
  const emoji = pick(SIZED)
  const colors = sample(data.colors.filter((c) => c.id !== 'green'), 3)
  const face = (rank: number): Face =>
    what === 'ribbon' ? { kind: 'ribbon', hex: colors[rank - 1].hex, scale: [0.45, 0.7, 0.95][rank - 1] }
      : what === 'tower' ? { kind: 'tower', hex: colors[rank - 1].hex, n: rank + 2 }
        : { kind: 'sized', emoji, scale: [0.45, 0.7, 1][rank - 1] }
  const lines = what === 'sized'
    ? { ask: sizedPrompt(emoji, first), done: SIZED_DONE[first ? 0 : 1] }
    : { ask: MEASURES.find((m) => m.what === what)!.ask[first ? 0 : 1], done: MEASURES.find((m) => m.what === what)!.done[first ? 0 : 1] }
  return {
    key: lines.ask, prompt: lines.ask, praise: `${RIGHT}|${lines.done}`, reveal: LIT, answer,
    choices: shuffle(ranks).map((r) => ({ id: String(r), label: `第 ${r} 种`, face: face(r), hint: LOOK_HINT })),
  }
}

/** 排队：从左边或右边数第几个 */
function queue(): PickQuestion {
  const row = sample(ANIMALS, 5)
  const side: Side = pick(['left', 'right'] as const)
  const n = randInt(2, 5)
  const answer = row[side === 'left' ? n - 1 : row.length - n]
  return {
    key: `${side}${n}`, prompt: spotPrompt(side, n), praise: `${RIGHT}|${spotDone(side, n)}`, reveal: LIT, answer,
    stage: { kind: 'side', from: side },
    choices: row.map((e) => ({ id: e, label: nameOf(e), face: { kind: 'spot', emoji: e }, hint: spotHint(side) })),
  }
}

/** 5 岁 比一比：两堆比多 → 三堆比多少 → 长短高矮大小 → 左右和第几 */
export const makeCompare = (level: Level): PickQuestion => (level <= 2 ? heaps(level as 1 | 2) : level === 3 ? measures() : queue())

export const compareLines = () => [
  RIGHT, COUNT_HINT, LOOK_HINT, LIT, ...Object.values(HEAP_DONE), ...SIZED_DONE,
  ...items.flatMap((i) => [heapPrompt(i.name, 'most'), heapPrompt(i.name, 'least')]),
  ...MEASURES.flatMap((m) => [...m.ask, ...m.done]), ...SIZED.flatMap((e) => [sizedPrompt(e, true), sizedPrompt(e, false)]),
  ...(['left', 'right'] as const).flatMap((s) => [spotHint(s), ...[2, 3, 4, 5].flatMap((n) => [spotPrompt(s, n), spotDone(s, n)])]),
]
