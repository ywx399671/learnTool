import words from '../data/words.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { PickQuestion } from './pick'

const GROUPS = [...new Set(words.map((w) => w.group))]
const groupLine = (group: string) => (group === '动物' ? '小动物' : group === '交通' ? '交通工具' : group === '自然' ? '大自然里的' : group)

const PROMPT = '仔细看，哪一个和别的不一样？'
const hint = (word: string) => `这是${word}，再找一找。`
const reveal = (word: string) => `${word}在这里，点一点${word}。`
const oddOne = (w: { word: string; group: string }) => `答对啦！${w.word}和别的不一样。`
const others = (group: string) => `别的都是${groupLine(group)}。`

/** 找不同类：一堆同类东西里混进一个别的 */
export function makeOdd(level: Level): PickQuestion {
  const [main, odd] = sample(GROUPS, 2)
  const answer = pick(words.filter((w) => w.group === odd))
  const rest = sample(words.filter((w) => w.group === main), level + 1)
  return {
    key: answer.word + main,
    prompt: PROMPT,
    praise: `${oddOne(answer)}|${others(main)}`,
    reveal: reveal(answer.word),
    answer: answer.word,
    choices: shuffle([answer, ...rest]).map((w) => ({
      id: w.word, label: w.word, face: { kind: 'picture', emoji: w.emoji }, hint: hint(w.word),
    })),
  }
}

export const oddLines = () => [PROMPT, ...GROUPS.map(others), ...words.flatMap((w) => [hint(w.word), reveal(w.word), oddOne(w)])]
