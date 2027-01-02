import countItems from '../data/count-items.json'
import patternSets from '../data/pattern-sets.json'
import shapeData from '../data/shapes.json'
import stickers from '../data/stickers.json'
import words from '../data/words.json'
import { numeral } from '../lib/chinese'
import { countHint, countPraise, countPrompt, countReveal, type CountItem, type CountQuestion } from '../questions/count'
import { listenHint, listenPraise, listenPrompt, listenReveal } from '../questions/listen'
import { patternHint, patternPraise, patternPrompt, patternReveal } from '../questions/pattern'
import { compareLines } from '../questions/compare'
import { goneLines } from '../questions/gone'
import { lineLines } from '../questions/line'
import { magicLines } from '../questions/magic'
import { pathLines } from '../questions/path'
import { storyLines } from '../questions/story'
import { bondLines } from '../questions/bond'
import { englishLines } from '../questions/english'
import { hanziLines } from '../questions/hanzi'
import { matrixLines } from '../questions/matrix'
import { oddLines } from '../questions/odd'
import { poemLines } from '../questions/poem'
import { binLine, SHAPES_HINT, SHAPES_PRAISE, SHAPES_PROMPT, shapesReveal } from '../questions/shapes'
import { sudokuLines } from '../questions/sudoku'
import { LINES, stickerLine, stickerName } from './lines'

/** 穷举应用里可能念到的每一句话，供生成配音和检查有没有漏配 */
export function allLines(): string[] {
  const out: string[] = Object.values(LINES)

  for (let n = 1; n <= 10; n++) out.push(numeral(n), countHint(n))
  const ask = (kind: CountQuestion['kind'], item: CountItem, total: number, part: number) => {
    const answer = kind === 'sub' ? total - part : total
    const q: CountQuestion = { kind, item, total, part, answer, choices: [], jitter: [] }
    out.push(countPrompt(q), countPraise(q), countReveal(q))
  }
  for (const item of countItems) for (let n = 1; n <= 10; n++) ask('count', item, n, 0)
  for (let total = 3; total <= 10; total++)
    for (let part = 1; part < total; part++)
      for (const kind of ['add', 'sub'] as const)
        for (const item of countItems) ask(kind, item, total, part)

  for (const answer of words) {
    const q = { answer, choices: [], showText: false }
    out.push(listenPrompt(q), listenPraise(q), listenReveal(q), listenHint(q, answer))
  }

  for (const set of patternSets) {
    for (const answer of set) {
      const q = { sequence: set, blank: 0, unit: 3, answer, choices: [] }
      out.push(patternPrompt(q), patternPrompt({ ...q, blank: set.length - 1 }), patternPraise(q), patternHint(answer), patternReveal(q))
    }
    for (const x of set) for (const y of set) for (const z of set) {
      if (x === y || y === z || x === z) continue
      for (const sequence of [[x, x, y, y], [x, y, y], [x, y, z]]) out.push(patternReveal({ sequence, blank: 0, unit: sequence.length, answer: x, choices: [] }))
    }
  }

  out.push(SHAPES_PROMPT, SHAPES_HINT, SHAPES_PRAISE)
  for (const color of shapeData.colors) for (const shape of shapeData.shapes) out.push(binLine({ id: 0, color, shape }), shapesReveal({ id: 0, color, shape }))

  out.push(...oddLines(), ...bondLines(), ...matrixLines(), ...hanziLines(), ...englishLines(), ...poemLines(), ...sudokuLines())
  out.push(...compareLines(), ...goneLines(), ...storyLines(), ...lineLines(), ...pathLines(), ...magicLines())

  // later：还没录音的贴纸，先用系统语音念
  for (const s of stickers) if (!s.later) out.push(stickerName(s.name), stickerLine(s.name))
  return [...new Set(out)]
}
