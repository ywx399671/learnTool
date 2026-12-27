import words from '../data/words.json'
import { sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { Word } from './listen'

export interface GoneQuestion {
  /** 一开始摆出来的东西 */
  shown: Word[]
  /** 拉开幕布以后剩下的，后两级会换位置 */
  left: Word[]
  answer: Word
  choices: Word[]
}

export const GONE_LOOK = '看一看，记住它们。'
export const GONE_ASK = '咦，谁不见了？'
export const GONE_HINT = '不是它。再看一遍，记住它们。'
const RIGHT = '答对啦，真棒！'
export const gonePraise = (q: GoneQuestion) => `${RIGHT}|原来是${q.answer.word}不见了。`
export const goneReveal = (q: GoneQuestion) => `${q.answer.word}在这里，点一点${q.answer.word}。`

/** 5 岁 谁不见了：记住 3 到 6 样东西，少了一样，找出是哪一样 */
export function makeGone(level: Level): GoneQuestion {
  const set = sample(words, level + 2 + 3)
  const shown = set.slice(0, level + 2)
  const [answer] = sample(shown, 1)
  const rest = shown.filter((w) => w !== answer)
  // 其他选项都是刚才没出现过的，要靠记忆，不能只看剩下的
  const others = set.slice(level + 2, level + 2 + (level === 1 ? 2 : 3))
  return { shown, left: level >= 3 ? shuffle(rest) : rest, answer, choices: shuffle([answer, ...others]) }
}

export const goneLines = () => [GONE_LOOK, GONE_ASK, GONE_HINT, RIGHT, ...words.flatMap((w) => [`原来是${w.word}不见了。`, `${w.word}在这里，点一点${w.word}。`])]
