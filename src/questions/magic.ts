import data from '../data/magic.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { Choice, PickQuestion } from './pick'

const RIGHT = '答对啦，真棒！'
const HINT = '不是这一个，再想一想。'
const LIT = '亮起来的字就是它，点一点。'
const WHICH = '空格里应该填哪一个字？'

// 选项都可以先听一听，不认识的字也能玩
const read = (char: string, word: string) => `${word}的${char}。`
const option = (char: string, listen: string): Choice => ({ id: char, label: char, face: { kind: 'text', text: char }, hint: HINT, listen })

type Side = [char: string, word: string]
const PAIRS = data.opposites as [Side, Side][]
const oppositePrompt = ([char, word]: Side) => `${word}的${char}，反过来是哪个字？`
const oppositeDone = ([a, b]: [Side, Side]) => `${a[0]}和${b[0]}，意思正好相反。`

function makeOpposite(size: number): PickQuestion {
  const pair = pick(PAIRS)
  const [from, to] = shuffle(pair)
  const others = sample(PAIRS.filter((p) => p !== pair), size - 1).map((p) => pick(p))
  return {
    key: from[0], prompt: oppositePrompt(from), praise: `${RIGHT}|${oppositeDone(pair)}`, reveal: LIT, answer: to[0],
    stage: { kind: 'text', text: from[0] },
    choices: shuffle([to, ...others]).map(([c, w]) => option(c, read(c, w))),
  }
}

const NOUNS = data.measures
const example = (measure: string) => { const n = NOUNS.find((m) => m.measure === measure)!; return `就像一${measure}${n.noun}的${measure}。` }
const phrase = (n: (typeof NOUNS)[number]) => `这是一${n.measure}${n.noun}。`

function makeMeasure(): PickQuestion {
  const n = pick(NOUNS)
  const others = sample(NOUNS.filter((m) => m !== n && !n.also.includes(m.measure)), 3)
  return {
    key: n.noun, prompt: `${WHICH}|一什么${n.noun}？`, praise: `${RIGHT}|${phrase(n)}`, reveal: `${phrase(n)}|${LIT}`, answer: n.measure,
    stage: { kind: 'spell', emoji: n.emoji, text: `一_${n.noun}`, whole: `一${n.measure}${n.noun}` },
    choices: shuffle([n, ...others]).map((m) => option(m.measure, example(m.measure))),
  }
}

const BUILDS = data.builds
const buildPrompt = (parts: string[]) => `${parts[0]}和${parts[1]}，合起来是哪个字？`

function makeBuild(size: number): PickQuestion {
  const b = pick(BUILDS)
  // 先用部件相同的字来干扰
  const rest = shuffle(BUILDS.filter((x) => x !== b))
  const near = rest.filter((x) => x.parts.some((p) => b.parts.includes(p)))
  const others = (size > 3 ? [...near, ...rest.filter((x) => !near.includes(x))] : rest).slice(0, size - 1)
  return {
    key: b.char, prompt: buildPrompt(b.parts), praise: `${RIGHT}|${b.why}`, reveal: `${b.why}|${LIT}`, answer: b.char,
    stage: { kind: 'build', parts: b.parts },
    choices: shuffle([b, ...others]).map((x) => option(x.char, read(x.char, x.word))),
  }
}

/** 6 岁 汉字魔法：反义词 → 量词 → 两个字合成一个字 → 混着来 */
export function makeMagic(level: Level): PickQuestion {
  if (level === 1) return makeOpposite(3)
  if (level === 2) return makeMeasure()
  if (level === 3) return makeBuild(3)
  return Math.random() < 0.65 ? makeBuild(4) : makeOpposite(4)
}

export const magicLines = () => [
  RIGHT, HINT, LIT, WHICH,
  ...PAIRS.flatMap((p) => [oppositeDone(p), ...p.flatMap((s) => [oppositePrompt(s), read(...s)])]),
  ...NOUNS.flatMap((n) => [`一什么${n.noun}？`, phrase(n), example(n.measure)]),
  ...BUILDS.flatMap((b) => [buildPrompt(b.parts), b.why, read(b.char, b.word)]),
]
