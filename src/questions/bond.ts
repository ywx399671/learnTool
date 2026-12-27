import { amount, numeral } from '../lib/chinese'
import { pick, randInt } from '../lib/random'
import type { Level } from '../lib/state'
import type { PickQuestion } from './pick'

const EMOJI = ['🍎', '🍓', '⭐', '🌻', '🍪', '⚽']
const HINT = '不对，数一数空格子有几个。'
const REVEAL = '一个一个地数空格子，点一点亮起来的数字。'
const prompt = (total: number, filled: number) => `一共要${amount(total, '个')}，现在有${amount(filled, '个')}，还差几个？`
const praise = (total: number, filled: number) => `答对啦！${numeral(filled)}和${numeral(total - filled)}，合起来是${numeral(total)}。`

const TOTALS: Record<Level, number[]> = { 1: [5], 2: [5, 8], 3: [8, 10], 4: [10] }

/** 凑一凑：在格子里看出一个数由哪两部分组成 */
export function makeBond(level: Level): PickQuestion {
  const total = pick(TOTALS[level])
  const filled = randInt(1, total - 1)
  const answer = total - filled
  const size = level === 1 ? 3 : 4
  const start = Math.max(1, Math.min(total - size, answer - randInt(0, size - 1)))
  return {
    key: `${total}-${filled}`,
    prompt: prompt(total, filled),
    praise: praise(total, filled),
    reveal: REVEAL,
    answer: String(answer),
    stage: { kind: 'frame', total, filled, emoji: pick(EMOJI) },
    choices: Array.from({ length: size }, (_, i) => String(start + i)).map((n) => ({
      id: n, label: `数字${n}`, face: { kind: 'text', text: n }, hint: HINT,
    })),
  }
}

export const bondLines = () => [HINT, REVEAL, ...[5, 8, 10].flatMap((t) => Array.from({ length: t - 1 }, (_, i) => [prompt(t, i + 1), praise(t, i + 1)]).flat())]
