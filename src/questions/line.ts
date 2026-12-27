import { numeral } from '../lib/chinese'
import { pick, randInt, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { PickQuestion } from './pick'

const RIGHT = '答对啦，真棒！'
const PROMPT = '看一看这列数字火车，空着的车厢是几？'
const HINT = '从第一节开始念一念，看看是怎么变的。'
const LIT = '亮起来的就是它，点一点。'
const RULES: Record<number, string> = {
  1: '从小到大，每次多一。', [-1]: '从大到小，每次少一。', 2: '两个两个地数，每次多二。', 5: '五个五个地数，每次多五。', 10: '十个十个地数，每次多十。',
}
const itIs = (n: number) => `空着的是${numeral(n)}。`
const CARS = 5

/** 每一级能出的火车：[第一节, 每次变多少] */
const TRAINS: Record<Level, [number, number][]> = {
  1: [1, 2, 3, 4, 5, 6].map((s) => [s, 1]),
  2: [5, 6, 7, 8, 9, 10].map((s) => [s, -1]),
  3: [...[8, 9, 10, 11, 12, 13, 14, 15, 16].map((s): [number, number] => [s, 1]), ...[14, 15, 16, 17, 18, 19, 20].map((s): [number, number] => [s, -1])],
  4: [...[1, 2, 4, 6, 8, 10].map((s): [number, number] => [s, 2]), [5, 5], [10, 5], [10, 10], [20, 10], [50, 10]],
}
const carsOf = ([start, step]: [number, number]) => Array.from({ length: CARS }, (_, i) => start + i * step)

/** 6 岁 数字火车：顺着数 → 倒着数 → 20 以内 → 两个、五个、十个地数 */
export function makeLine(level: Level): PickQuestion {
  const train = pick(TRAINS[level])
  const cars = carsOf(train)
  const step = train[1]
  const blank = randInt(1, CARS - 1)
  const answer = cars[blank]
  // 干扰项是相邻的数，不用车上已经有的
  const near = [answer + 1, answer - 1, answer + step, answer - step, answer + 2, answer - 2, answer + 3, answer - 3, answer + 4, answer + 5, answer + 6, answer + 7]
  const others = [...new Set(near)].filter((n) => n > 0 && n <= 100 && !cars.includes(n)).slice(0, level === 1 ? 2 : 3)
  return {
    key: `${train}-${blank}`, prompt: PROMPT, praise: `${RIGHT}|${itIs(answer)}|${RULES[step]}`, reveal: `${RULES[step]}|${LIT}`, answer: String(answer),
    stage: { kind: 'numbers', cells: cars.map((n, i) => (i === blank ? null : n)) },
    choices: shuffle([answer, ...others]).map((n) => ({ id: String(n), label: `数字${n}`, face: { kind: 'text', text: String(n) }, hint: HINT })),
  }
}

export const lineLines = () => [
  RIGHT, PROMPT, HINT, LIT, ...Object.values(RULES),
  ...[...new Set(Object.values(TRAINS).flat().flatMap((t) => carsOf(t).slice(1)))].map(itIs),
]
