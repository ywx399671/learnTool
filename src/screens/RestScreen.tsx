import { useEffect, useState } from 'react'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { REST_MS, restRemaining } from '../lib/state'
import { getState } from '../lib/store'
import { Bird } from '../ui/Bird'
import { PlayIcon } from '../ui/icons'
import { ParentButton } from '../ui/ParentGate'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LINES } from '../voice/lines'

export function RestScreen({ onDone, onParent }: { onDone: () => void; onParent: () => void }) {
  const [left, setLeft] = useState(() => restRemaining(getState(), Date.now()))
  useEffect(() => {
    void say(LINES.rest)
    const timer = setInterval(() => setLeft(restRemaining(getState(), Date.now())), 1000)
    return () => clearInterval(timer)
  }, [])
  const awake = left === 0
  return (
    <main className="screen rest">
      <Meadow night={!awake} />
      <header className="home-bar"><span /><ParentButton onUnlock={onParent} /></header>
      <Bird mood={awake ? 'happy' : 'sleep'} className="rest-bird" />
      {awake ? (
        <Tap label="继续玩" className="big-round is-go" onTap={() => { sfx.tap(); onDone() }}><PlayIcon /></Tap>
      ) : (
        <>
          <div className="rest-bar" role="progressbar" aria-label="休息进度"><i style={{ width: `${(1 - left / REST_MS) * 100}%` }} /></div>
          <p className="rest-text">休息一下，还有 {Math.ceil(left / 60_000)} 分钟</p>
        </>
      )}
    </main>
  )
}
