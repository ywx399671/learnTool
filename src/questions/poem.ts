import poems from '../data/poems.json'
import { sample, shuffle } from '../lib/random'
import type { PickQuestion } from './pick'

export type Poem = (typeof poems)[number]
export type PoemQuestion =
  | { kind: 'read'; key: string; poem: Poem }
  | { kind: 'order'; key: string; poem: Poem; shuffled: number[] }
  | ({ kind: 'pick' } & PickQuestion)

const RIGHT = '答对啦，真棒！'
const NEXT = '听一听，下一句是什么？'
const NOT_NEXT = '不是这一句，再听一听。'
const NEXT_LIT = '亮起来的就是下一句，点一点它。'
const THINK = '再想一想，听听这句诗。'
const PICTURE_LIT = '亮起来的就是答案，点一点它。'
export const ORDER_PROMPT = '按顺序点一点，把这首诗排整齐。'
export const ORDER_HINT = '还没有轮到这一句，再想一想。'
export const ORDER_LIT = '亮起来的就是这一句，点一点它。'
export const READ_DONE = '读完啦！我们来玩诗词游戏吧。'
export const ORDER_PRAISE = '太厉害啦，整首诗都排好了！'

export const poemsFor = (age: number) => poems.filter((p) => p.age === age)
export const poemTitle = (p: Poem) => `我们来读古诗《${p.title}》。`
export const poemAuthor = (p: Poem) => `作者是${p.author.split('，')[0] === '古诗' ? '古代的诗人' : `${p.author.split('，')[0]}代的${p.author.split('，')[1]}`}。`

function askPicture(poem: Poem, i: number): PoemQuestion {
  const ask = poem.asks[i]
  return {
    kind: 'pick', key: `${poem.id}-ask${i}`,
    prompt: ask.text,
    praise: `${RIGHT}|${poem.lines[ask.line]}`,
    reveal: `${poem.lines[ask.line]}|${PICTURE_LIT}`,
    answer: ask.answer,
    choices: shuffle([ask.answer, ...ask.others]).map((emoji) => ({
      id: emoji, label: emoji, face: { kind: 'picture', emoji }, hint: `${THINK}|${poem.lines[ask.line]}`,
    })),
  }
}

function askNext(poem: Poem, i: number, size: number): PoemQuestion {
  const next = poem.lines[i + 1]
  const others = sample(poem.lines.filter((_, k) => k !== i && k !== i + 1), size - 1)
  return {
    kind: 'pick', key: `${poem.id}-next${i}`,
    prompt: `${NEXT}|${poem.lines[i]}`,
    praise: `${RIGHT}|${poem.lines[i]}|${next}`,
    reveal: `${poem.lines[i]}|${next}|${NEXT_LIT}`,
    answer: next,
    stage: { kind: 'verse', title: poem.title, text: poem.lines[i] },
    choices: shuffle([next, ...others]).map((line) => ({
      id: line, label: line, face: { kind: 'verse', text: line }, hint: `${NOT_NEXT}|${poem.lines[i]}`, listen: line,
    })),
  }
}

/** 一关学一首诗：先完整读一遍，再做 4 道小题。按顺序换诗，学完一轮再从头复习 */
export function makePoemRound(age: number, rounds: number): PoemQuestion[] {
  const list = poemsFor(age)
  const poem = list[rounds % list.length]
  const read: PoemQuestion = { kind: 'read', key: `${poem.id}-read`, poem }
  if (age === 5) {
    const [a, b] = shuffle([0, 1, 2])
    return [read, askPicture(poem, 0), askNext(poem, a, 2), askPicture(poem, 1), askNext(poem, b, 2)]
  }
  const [a, b] = shuffle([0, 1, 2])
  let order = shuffle([0, 1, 2, 3])
  while (order.every((v, i) => v === i)) order = shuffle(order)
  return [read, askPicture(poem, 0), askNext(poem, a, 3), askNext(poem, b, 3), { kind: 'order', key: `${poem.id}-order`, poem, shuffled: order }]
}


export const poemLines = () => [
  RIGHT, NEXT, NOT_NEXT, NEXT_LIT, THINK, PICTURE_LIT, ORDER_PROMPT, ORDER_HINT, ORDER_LIT, READ_DONE, ORDER_PRAISE,
  ...poems.flatMap((p) => [poemTitle(p), poemAuthor(p), ...p.lines, p.meaning, ...p.asks.map((a) => a.text)]),
]
