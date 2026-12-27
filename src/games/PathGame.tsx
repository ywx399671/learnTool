import { useEffect, useRef, useState } from 'react'
import { sfx } from '../lib/sfx'
import {
  makePath, move, PATH_BUMP, PATH_KEY_PROMPT, PATH_NO_KEY, PATH_PRAISE, PATH_PROMPT, PATH_SHORT, PATH_SHOW, pathGoal, pathKey, type Dir, type PathQuestion,
} from '../questions/path'
import { Bird } from '../ui/Bird'
import { ArrowIcon, EraseIcon, PlayIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'

const TURN: Record<Dir, number> = { right: 0, down: 90, left: 180, up: -90 }
const NAME: Record<Dir, string> = { up: '向上', down: '向下', left: '向左', right: '向右' }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** 先排好箭头，再出发；走错了会标出是哪一步 */
function PathBoard({ q, phase, onRight, onWrong }: BoardProps<PathQuestion>) {
  const [steps, setSteps] = useState<Dir[]>([])
  const [at, setAt] = useState(q.start)
  const [now, setNow] = useState(-1)
  const [bad, setBad] = useState(-1)
  const [hasKey, setHasKey] = useState(false)
  const [running, setRunning] = useState(false)
  const [guided, setGuided] = useState(false)
  const misses = useRef(0)
  const alive = useRef(true)
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  const most = q.best.length + 2
  const idle = !running && phase !== 'done'

  const run = async (list: Dir[]) => {
    setRunning(true)
    setBad(-1)
    let here = q.start
    let key = q.key === undefined
    let fault = ''
    for (let i = 0; i < list.length; i++) {
      await wait(i ? 480 : 200)
      if (!alive.current) return
      setNow(i)
      const next = move(q, here, list[i])
      if (next === null || (next === q.goal && !key)) {
        setBad(i)
        fault = next === null ? PATH_BUMP : PATH_NO_KEY
        break
      }
      here = next
      sfx.tap()
      setAt(here)
      if (here === q.key) { key = true; setHasKey(true); sfx.snap() }
      if (here === q.goal) break
    }
    await wait(450)
    if (!alive.current) return
    setNow(-1)
    if (!fault && here === q.goal) return onRight()
    // 回到起点，箭头留着，改哪一步由孩子决定
    misses.current += 1
    const help = misses.current >= 3
    if (help) { setGuided(true); setSteps([]); setBad(-1) }
    setAt(q.start)
    setHasKey(false)
    setRunning(false)
    void onWrong(help ? PATH_SHOW : fault || PATH_SHORT)
  }

  const add = (dir: Dir) => {
    sfx.snap()
    // 有一步错了时，接着点箭头就从那一步重新排
    const next = [...(bad >= 0 ? steps.slice(0, bad) : steps), dir]
    setBad(-1)
    setSteps(next)
    if (guided && next.length === q.best.length) void run(next)
  }

  const trail = new Map<number, Dir>()
  if (guided) q.best.reduce((cell, dir) => { trail.set(cell, dir); return move(q, cell, dir)! }, q.start)
  const full = steps.length >= most && bad < 0

  return (
    <div className="path">
      <div className="path-map" style={{ '--cols': q.cols } as React.CSSProperties}>
        {Array.from({ length: q.cols * q.rows }, (_, i) => (
          <span key={i} className={i === q.start ? 'is-start' : ''}>
            {q.trees.includes(i) && <Picture emoji="🌳" />}
            {i === q.goal && <Picture emoji={pathGoal(q)} />}
            {i === q.key && !hasKey && <Picture emoji="🔑" />}
            {trail.has(i) && i !== q.key && i !== at && <i><ArrowIcon turn={TURN[trail.get(i)!]} /></i>}
          </span>
        ))}
        <span className="path-bird" style={{ '--x': at % q.cols, '--y': Math.floor(at / q.cols) } as React.CSSProperties}><Bird mood={phase === 'done' ? 'happy' : 'idle'} /></span>
      </div>
      <div className="path-side">
        <div className="path-steps">
          {Array.from({ length: most }, (_, i) => (
            <span key={i} className={`${steps[i] ? 'is-set' : ''} ${i === now ? 'is-now' : ''} ${i === bad ? 'is-bad' : ''}`}>{steps[i] && <ArrowIcon turn={TURN[steps[i]]} />}</span>
          ))}
        </div>
        <div className="path-pad">
          {(['up', 'left', 'right', 'down'] as Dir[]).map((dir) => {
            const next = guided && q.best[steps.length] === dir
            return (
              <Tap key={dir} label={NAME[dir]} className={`tile to-${dir} ${next && idle ? 'is-glow' : guided ? 'is-dim' : ''}`} disabled={!idle || full || (guided && !next)} onTap={() => add(dir)}>
                <ArrowIcon turn={TURN[dir]} />
              </Tap>
            )
          })}
        </div>
        <div className="path-buttons">
          <Tap label="擦掉一步" className="round-button" disabled={!idle || guided || !steps.length} onTap={() => { sfx.tap(); setSteps(steps.slice(0, bad >= 0 ? bad : -1)); setBad(-1) }}><EraseIcon /></Tap>
          <Tap label="出发" className="round-button is-go" disabled={!idle || guided || !steps.length} onTap={() => { sfx.tap(); void run(steps) }}><PlayIcon /></Tap>
        </div>
      </div>
    </div>
  )
}

export const pathGame: GameDef<PathQuestion> = {
  id: 'path',
  name: '箭头指路',
  backdrop: 'booth',
  generate: makePath,
  key: pathKey,
  prompt: (q) => (q.key === undefined ? PATH_PROMPT : PATH_KEY_PROMPT),
  praise: () => PATH_PRAISE,
  reveal: () => null,
  selfReveal: true,
  Board: PathBoard,
}
