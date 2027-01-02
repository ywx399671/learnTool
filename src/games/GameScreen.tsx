import { useEffect, useRef, useState } from 'react'
import { sfx } from '../lib/sfx'
import { canSpeak, onVoicesChanged, say, stopSpeaking } from '../lib/speech'
import type { GameId } from '../lib/state'
import { completeRound, getState, recordAnswer, type Reward } from '../lib/store'
import { Bird, type Mood } from '../ui/Bird'
import { HomeIcon, PlayIcon, SoundIcon } from '../ui/icons'
import { Booth, Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { plainText } from '../voice/clauses'
import { LINES } from '../voice/lines'
import { GAMES, subjectOf } from './index'
import type { Phase } from './types'

const QUESTIONS_PER_ROUND = 5

interface Props {
  id: GameId
  onExit: () => void
  onFinish: (reward: Reward) => void
}

export function GameScreen({ id, onExit, onFinish }: Props) {
  const game = GAMES[id]
  const seen = useRef(new Set<string>())
  const [round] = useState(() => game.makeRound?.(getState().games[id].rounds))
  const makeQuestion = (n: number) => {
    if (round) return round[n]
    const { level } = getState().games[id]
    let q = game.generate(level)
    for (let i = 0; i < 20 && seen.current.has(game.key(q)); i++) q = game.generate(level)
    seen.current.add(game.key(q))
    return q
  }

  const [index, setIndex] = useState(0)
  const [q, setQ] = useState(() => makeQuestion(0))
  const [phase, setPhase] = useState<Phase>('ask')
  const [mood, setMood] = useState<Mood>('idle')
  const [leaving, setLeaving] = useState(false)
  const [replay, setReplay] = useState(0)
  const [voiceOk, setVoiceOk] = useState(canSpeak)
  const wrongs = useRef(0)
  const misses = useRef(0)
  const answered = useRef(false)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    const off = onVoicesChanged(() => setVoiceOk(canSpeak()))
    return () => { alive.current = false; off(); stopSpeaking() }
  }, [])

  const ask = () => { if (game.readsItself?.(q)) setReplay((n) => n + 1); else void say(game.prompt(q)) }

  useEffect(() => {
    if (game.readsItself?.(q)) return
    const timer = setTimeout(() => void say(game.prompt(q)), 400)
    return () => clearTimeout(timer)
  }, [game, q])

  const onRight = async () => {
    if (answered.current) return
    answered.current = true
    setPhase('done')
    setMood('happy')
    sfx.right()
    if (!game.isPractice?.(q)) recordAnswer(id, wrongs.current === 0)
    if (wrongs.current > 0) misses.current += 1
    await Promise.all([say(game.praise(q)), new Promise((r) => setTimeout(r, 1400))])
    if (!alive.current) return
    if (index + 1 === QUESTIONS_PER_ROUND) return onFinish(completeRound(id, misses.current))
    answered.current = false
    wrongs.current = 0
    setIndex(index + 1)
    setQ(makeQuestion(index + 1))
    setPhase('ask')
    setMood('idle')
  }

  const onWrong = async (hint: string) => {
    wrongs.current += 1
    sfx.oops()
    setMood('think')
    if (wrongs.current >= 2 && !(game.selfReveal || game.isSelfRevealing?.(q))) {
      stopSpeaking()
      setPhase('reveal')
      const line = game.reveal(q)
      return line ? say(line) : true
    }
    return hint ? say(hint) : true
  }

  const Board = game.Board
  const subject = subjectOf(id)
  return (
    <main className={`screen game game-${id} tone-${subject}`}>
      {game.backdrop === 'booth' ? <Booth subject={subject} /> : <Meadow low />}
      <header className="game-bar">
        <Tap label="回家" className="round-button" onTap={() => { sfx.tap(); setLeaving(true); void say(LINES.leave) }}>
          <HomeIcon />
        </Tap>
        <ol className="progress" aria-label={`第 ${index + 1} 题，共 ${QUESTIONS_PER_ROUND} 题`}>
          {Array.from({ length: QUESTIONS_PER_ROUND }, (_, i) => (
            <li key={i} className={i < index || (i === index && phase === 'done') ? 'is-done' : i === index ? 'is-now' : ''}>
              <svg viewBox="0 0 60 56" aria-hidden="true"><path d="M8 6h44L30 48z" /></svg>
            </li>
          ))}
        </ol>
        <Tap label="再听一遍" className="bird-button" disabled={phase !== 'ask'} onTap={ask}>
          <Bird mood={mood} />
          <span className="bird-sound"><SoundIcon /></span>
        </Tap>
      </header>
      {!voiceOk && !game.showsText && <p className="caption">{plainText(game.prompt(q))}</p>}
      <section className="board">
        <Board key={index} q={q} phase={phase} onRight={onRight} onWrong={onWrong} replay={replay} />
      </section>
      {leaving && (
        <div className="overlay" role="dialog" aria-label="要回家吗">
          <Tap label="继续玩" className="big-round is-go" onTap={() => { setLeaving(false); ask() }}><PlayIcon /></Tap>
          <Tap label="回家" className="big-round" onTap={onExit}><HomeIcon /></Tap>
        </div>
      )}
    </main>
  )
}
