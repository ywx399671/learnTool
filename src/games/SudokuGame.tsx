import { useEffect, useRef, useState } from 'react'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import {
  makeSudoku, SUDOKU_HINT, SUDOKU_PRAISE, SUDOKU_PROMPT, SUDOKU_SHOW, SUDOKU_WRONG, type SudokuQuestion,
} from '../questions/sudoku'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'

function SudokuBoard({ q, phase, onRight, onWrong }: BoardProps<SudokuQuestion>) {
  const [filled, setFilled] = useState(q.given)
  const [cell, setCell] = useState(() => q.given.indexOf(false))
  const [clash, setClash] = useState<number[]>([])
  const misses = useRef<Record<number, number>>({})
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  const place = async (i: number, speech?: string) => {
    const next = filled.map((f, k) => f || k === i)
    sfx.snap()
    setFilled(next)
    setClash([])
    setCell(next.indexOf(false))
    if (speech) await say(speech)
    if (alive.current && !next.includes(false)) onRight()
  }

  const choose = (v: number) => {
    if (cell < 0) return
    sfx.tap()
    if (q.solution[cell] === v) return void place(cell)
    misses.current[cell] = (misses.current[cell] ?? 0) + 1
    if (misses.current[cell] >= 2) {
      void onWrong('')
      return void place(cell, SUDOKU_SHOW)
    }
    const row = Math.floor(cell / q.size), col = cell % q.size
    // 标出横排竖列里已经有的那几个
    const same = q.solution.flatMap((s, k) => (filled[k] && s === v && (Math.floor(k / q.size) === row || k % q.size === col) ? [k] : []))
    setClash(same)
    void onWrong(same.length ? SUDOKU_HINT : SUDOKU_WRONG)
  }

  return (
    <div className="sudoku-wrap">
      <div className={`sudoku sudoku-${q.size}`}>
        {q.solution.map((v, i) => (
          <Tap
            key={i} label={filled[i] ? `第 ${i + 1} 格` : `第 ${i + 1} 格，空着`} disabled={filled[i] || phase === 'done'}
            className={`sudoku-cell ${q.given[i] ? '' : 'is-mine'} ${i === cell ? 'is-current' : ''} ${clash.includes(i) ? 'is-clash' : ''}`}
            onTap={() => { sfx.tap(); setCell(i); setClash([]) }}
          >
            {filled[i] ? <Picture emoji={q.emojis[v]} /> : i === cell && <span aria-hidden="true">?</span>}
          </Tap>
        ))}
      </div>
      <div className="sudoku-picks">
        {q.emojis.map((e, v) => (
          <Tap key={e} label={`放图案 ${v + 1}`} className="tile" disabled={phase === 'done'} onTap={() => choose(v)}><Picture emoji={e} /></Tap>
        ))}
      </div>
    </div>
  )
}

export const sudokuGame: GameDef<SudokuQuestion> = {
  id: 'sudoku',
  name: '图案数独',
  backdrop: 'playroom',
  generate: makeSudoku,
  key: (q) => q.solution.join('') + q.given.map(Number).join(''),
  prompt: () => SUDOKU_PROMPT,
  praise: () => SUDOKU_PRAISE,
  reveal: () => null,
  selfReveal: true,
  Board: SudokuBoard,
}
