import words from '../data/words.json'
import { sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export interface SudokuQuestion { size: number; solution: number[]; given: boolean[]; emojis: string[] }

export const SUDOKU_PROMPT = '每一横排，每一竖列，图案都不能重复。空格里放什么？'
export const SUDOKU_HINT = '横着看看，竖着看看，已经有它啦。'
export const SUDOKU_WRONG = '再想一想，这里放别的才对。'
export const SUDOKU_SHOW = '看，这里应该放它。'
export const SUDOKU_PRAISE = '太厉害啦，全部填对了！'
export const sudokuLines = () => [SUDOKU_PROMPT, SUDOKU_HINT, SUDOKU_WRONG, SUDOKU_SHOW, SUDOKU_PRAISE]

/** 数一数在给定格子下有几种填法，超过 1 就停 */
export function countSolutions(size: number, cells: (number | null)[]): number {
  const i = cells.indexOf(null)
  if (i < 0) return 1
  let found = 0
  const row = Math.floor(i / size), col = i % size
  for (let v = 0; v < size && found < 2; v++) {
    const clash = cells.some((c, k) => c === v && (Math.floor(k / size) === row || k % size === col))
    if (clash) continue
    const next = [...cells]
    next[i] = v
    found += countSolutions(size, next)
  }
  return found
}

const LEVELS: Record<Level, [size: number, blanks: number]> = { 1: [3, 3], 2: [3, 4], 3: [4, 5], 4: [4, 7] }

/** 图案数独：3×3 或 4×4，横竖不重复，保证只有一种填法 */
export function makeSudoku(level: Level): SudokuQuestion {
  const [size, blanks] = LEVELS[level]
  const rows = shuffle(Array.from({ length: size }, (_, i) => i))
  const cols = shuffle(Array.from({ length: size }, (_, i) => i))
  const solution = rows.flatMap((r) => cols.map((c) => (r + c) % size))
  for (;;) {
    const hidden = new Set(sample(solution.map((_, i) => i), blanks))
    if (countSolutions(size, solution.map((v, i) => (hidden.has(i) ? null : v))) !== 1) continue
    // 四种图案来自不同类别，一眼能分清
    const groups = sample([...new Set(words.map((w) => w.group))], size)
    const emojis = groups.map((g) => sample(words.filter((w) => w.group === g), 1)[0].emoji)
    return { size, solution, given: solution.map((_, i) => !hidden.has(i)), emojis }
  }
}
