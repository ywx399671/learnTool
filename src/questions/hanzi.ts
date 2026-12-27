import list from '../data/hanzi.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { PickQuestion } from './pick'

type Hanzi = (typeof list)[number]
const prompt = (h: Hanzi) => `${h.word}的${h.char}，是哪一个字？`
const praise = (h: Hanzi) => `答对啦！这是${h.word}的${h.char}。`
const hint = (h: Hanzi) => `这是${h.word}的${h.char}，再找一找。`
const REVEAL = '亮起来的字就是它，点一点。'

/** 认汉字：听词语，找出其中的字；高等级用长得像的字来干扰 */
export function makeHanzi(level: Level): PickQuestion {
  const answer = pick(list)
  const rest = list.filter((h) => h !== answer)
  const alike = shuffle(rest.filter((h) => h.set === answer.set))
  const far = shuffle(rest.filter((h) => h.set !== answer.set))
  const size = level === 1 ? 3 : level === 4 ? 6 : 4
  const others = level <= 2 ? far : [...alike, ...far]
  return {
    key: answer.char,
    prompt: prompt(answer),
    praise: praise(answer),
    reveal: REVEAL,
    answer: answer.char,
    choices: shuffle([answer, ...others.slice(0, size - 1)]).map((h) => ({
      id: h.char, label: h.char, face: { kind: 'text', text: h.char }, hint: hint(h),
    })),
  }
}

export const hanziLines = () => [REVEAL, ...sample(list, list.length).flatMap((h) => [prompt(h), praise(h), hint(h)])]
