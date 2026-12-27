import words from '../data/words.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export type Word = (typeof words)[number]
export interface ListenQuestion { answer: Word; choices: Word[]; showText: boolean }

export function makeListen(level: Level): ListenQuestion {
  const answer = pick(words)
  const others = words.filter((w) => w.word !== answer.word)
  const size = level === 1 ? 2 : level === 2 ? 3 : 4
  // 最高一级的干扰项来自同一类，更难分辨
  const pool = level === 4 ? others.filter((w) => w.group === answer.group) : others
  return { answer, choices: shuffle([answer, ...sample(pool, size - 1)]), showText: level >= 3 }
}

export const listenPrompt = (q: ListenQuestion) => `找一找，${q.answer.word}在哪里？`
export const listenHint = (q: ListenQuestion, picked: Word) => `这是${picked.word}，再找一找。|${q.answer.word}在哪里呢？`
export const listenPraise = (q: ListenQuestion) => `答对啦！这是${q.answer.word}！`
export const listenReveal = (q: ListenQuestion) => `${q.answer.word}在这里，点一点${q.answer.word}。`
