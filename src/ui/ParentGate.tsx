import { useEffect, useRef, useState } from 'react'
import { randInt } from '../lib/random'
import { GearIcon } from './icons'

const HOLD_MS = 2000

/** 家长入口：长按 2 秒，再答一道乘法题 */
export function ParentButton({ onUnlock }: { onUnlock: () => void }) {
  const [holding, setHolding] = useState(false)
  const [asking, setAsking] = useState(false)
  const timer = useRef(0)
  const start = () => {
    setHolding(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { setHolding(false); setAsking(true) }, HOLD_MS)
  }
  const cancel = () => { clearTimeout(timer.current); setHolding(false) }
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <>
      <button
        type="button"
        className={`parent-button ${holding ? 'is-holding' : ''}`}
        aria-label="家长区，长按两秒进入"
        onPointerDown={start}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onKeyDown={(e) => { if (e.key === 'Enter') setAsking(true) }}
      >
        <svg className="hold-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="1" /></svg>
        <GearIcon />
        <span>家长长按</span>
      </button>
      {asking && <Gate onClose={() => setAsking(false)} onPass={() => { setAsking(false); onUnlock() }} />}
    </>
  )
}

function Gate({ onClose, onPass }: { onClose: () => void; onPass: () => void }) {
  const [[a, b]] = useState(() => [randInt(6, 9), randInt(6, 9)])
  const [typed, setTyped] = useState('')
  const [wrong, setWrong] = useState(0)

  const press = (digit: number) => {
    const next = typed + digit
    if (next.length < 2) return setTyped(next)
    if (Number(next) === a * b) return onPass()
    if (wrong === 2) return onClose()
    setWrong(wrong + 1)
    setTyped('')
  }

  return (
    <div className="overlay" role="dialog" aria-label="家长验证">
      <div className="gate-card">
        <p>{wrong ? '不对，再算一次' : '请家长回答'}</p>
        <p className="gate-sum">{a} × {b} = <b>{typed.padEnd(2, '_')}</b></p>
        <div className="keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <button key={n} type="button" onClick={() => press(n)}>{n}</button>)}
          <button type="button" className="keypad-close" onClick={onClose}>返回</button>
          <button type="button" onClick={() => press(0)}>0</button>
          <button type="button" className="keypad-close" onClick={() => setTyped('')}>清除</button>
        </div>
      </div>
    </div>
  )
}
