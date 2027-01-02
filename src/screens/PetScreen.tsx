import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { allGrown, FULL, canChoose, PET_IDS, PET_NAMES, STAGE_AT, STAGE_NAMES, stageFor, stageProgress, type PetId } from '../lib/pets'
import { sfx } from '../lib/sfx'
import { say, stopSpeaking } from '../lib/speech'
import { adoptPet, feed, getState, useAppState } from '../lib/store'
import { HomeIcon } from '../ui/icons'
import { Pet, type PetMood } from '../ui/Pet'
import { Picture } from '../ui/Picture'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { foodLine, LATER_LINES, petGrow, petHatch } from '../voice/lines'

const FRUITS = ['🍎', '🍓', '🍌', '🍇', '🍉', '🥕']
const TRAY = 6

/** 一个果子：拖到宠物身上，或者直接点一下 */
function Fruit({ emoji, onFeed, near }: { emoji: string; onFeed: () => void; near: (x: number, y: number) => boolean }) {
  const from = useRef<{ id: number; x: number; y: number } | null>(null)
  const [move, setMove] = useState<[number, number] | null>(null)
  const dropped = useRef(-Infinity)
  const end = (e: PointerEvent, cancelled: boolean) => {
    const start = from.current
    if (!start || start.id !== e.pointerId) return
    from.current = null
    dropped.current = performance.now()
    setMove(null)
    if (cancelled) return
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 14 || near(e.clientX, e.clientY)) onFeed()
  }
  return (
    <button
      type="button" aria-label="喂一个果子" className={`pet-fruit ${move ? 'is-dragging' : ''}`}
      style={move ? { transform: `translate(${move[0]}px, ${move[1]}px) scale(1.15)` } : undefined}
      onPointerDown={(e) => {
        if (from.current || e.button !== 0) return
        from.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
        e.currentTarget.setPointerCapture(e.pointerId)
        setMove([0, 0])
      }}
      onPointerMove={(e) => { const s = from.current; if (s && s.id === e.pointerId) setMove([e.clientX - s.x, e.clientY - s.y]) }}
      onPointerUp={(e) => end(e, false)}
      onPointerCancel={(e) => end(e, true)}
      // 键盘和旁白只触发 click
      onClick={() => { if (performance.now() - dropped.current > 700) onFeed() }}
    >
      <Picture emoji={emoji} />
    </button>
  )
}

/** 养成以后说的话：还有蛋就请孩子去领 */
const grownLine = () => (allGrown(getState().pets) ? LATER_LINES.allGrown : LATER_LINES.grown)

export function PetScreen({ onHome }: { onHome: () => void }) {
  const { pets } = useAppState()
  const [mood, setMood] = useState<PetMood>('idle')
  const [party, setParty] = useState(0)
  const [served, setServed] = useState(0)
  const stageBox = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const { current } = pets
  const fed = current ? pets.fed[current] ?? 0 : 0
  const stage = stageFor(fed)
  const grown = fed >= FULL

  useEffect(() => {
    const p = getState().pets
    const full = p.current && (p.fed[p.current] ?? 0) >= FULL
    void say(!p.current ? LATER_LINES.chooseEgg : full ? grownLine() : p.food ? foodLine(p.food) : LATER_LINES.noFood)
    return () => { clearTimeout(timer.current); stopSpeaking() }
  }, [])

  const show = (next: PetMood, ms: number) => {
    clearTimeout(timer.current)
    setMood(next)
    timer.current = window.setTimeout(() => setMood('idle'), ms)
  }
  const near = (x: number, y: number) => {
    const r = stageBox.current?.getBoundingClientRect()
    return !!r && x > r.left && x < r.right && y > r.top && y < r.bottom
  }
  const give = () => {
    if (!current || grown || !getState().pets.food) return
    feed()
    setServed((n) => n + 1)
    const now = stageFor(getState().pets.fed[current] ?? 0)
    if (now > stage) {
      sfx.win()
      setParty((n) => n + 1)
      show('happy', 3200)
      void say(now === 1 ? petHatch(PET_NAMES[current]) : now === 4 ? `${petGrow(PET_NAMES[current], STAGE_NAMES[4])}${grownLine()}` : petGrow(PET_NAMES[current], STAGE_NAMES[now]))
    } else {
      sfx.snap()
      show(stage === 0 ? 'happy' : 'eat', 450)
    }
  }
  const choose = (id: PetId) => {
    sfx.tap()
    if (!canChoose(pets, id)) return void say(LATER_LINES.petWait)
    setMood('idle')
    adoptPet(id)
    const p = getState().pets
    void say((p.fed[id] ?? 0) >= FULL ? grownLine() : p.food ? foodLine(p.food) : LATER_LINES.noFood)
  }

  return (
    <main className="screen pet-screen">
      <Meadow low />
      <header className="game-bar">
        <Tap label="回家" className="round-button" onTap={() => { sfx.tap(); onHome() }}><HomeIcon /></Tap>
        <h1>{current ? PET_NAMES[current] : '选一颗蛋'}</h1>
        <span className="pet-food" aria-label={`还有 ${pets.food} 个果子`}><Picture emoji="🍎" />{pets.food}</span>
      </header>

      {current ? (
        <>
          <div className="pet-stage" ref={stageBox}>
            {/* 每吃一口轻轻弹一下；长大时整只重新出场 */}
            <div key={party} className={party ? 'pet-grow' : ''}><Pet id={current} stage={stage} mood={mood} /></div>
            {party > 0 && mood === 'happy' && <div key={`c${party}`} className="confetti" aria-hidden="true">{['#EE5A47', '#3B7DDD', '#FFC53A', '#2FA587', '#F07F2E', '#fff', '#EE5A47', '#3B7DDD', '#FFC53A', '#2FA587', '#F07F2E', '#fff'].map((background, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, background, animationDelay: `${(i % 5) * 0.1}s` }} />)}</div>}
          </div>
          <div className="pet-level">
            <b>{STAGE_NAMES[stage]}</b>
            <div className="pet-bar" role="progressbar" aria-label="长大进度" aria-valuenow={Math.round(stageProgress(fed) * 100)}><i style={{ width: `${stageProgress(fed) * 100}%` }} /></div>
            <span>{grown ? '养成啦' : `再吃 ${STAGE_AT[stage + 1] - fed} 个`}</span>
          </div>
        </>
      ) : null}

      <div className={current ? 'pet-bottom' : 'pet-choose'}>
        <nav className="pet-list" aria-label="我的宠物">
          {PET_IDS.map((id) => {
            const open = canChoose(pets, id)
            return (
              <Tap key={id} label={open ? PET_NAMES[id] : `${PET_NAMES[id]}，先养大现在这只`} current={id === current} className={`pet-card ${open ? '' : 'is-locked'}`} onTap={() => choose(id)}>
                <Pet id={id} stage={stageFor(pets.fed[id] ?? 0)} />
                {!current && <span>{PET_NAMES[id]}</span>}
              </Tap>
            )
          })}
        </nav>
        {current && (
          <div className="pet-tray">
            {grown ? <p>{allGrown(pets) ? '三只都养大啦，真了不起' : '可以再领一颗蛋'}</p> : pets.food
              ? Array.from({ length: Math.min(TRAY, pets.food) }, (_, i) => served + i).map((n) => <Fruit key={n} emoji={FRUITS[n % FRUITS.length]} onFeed={give} near={near} />)
              : <p>再玩一关，就有果子了</p>}
          </div>
        )}
      </div>
    </main>
  )
}
