import { useEffect, useState } from 'react'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import type { Age } from '../lib/state'
import {
  makePoemRound, ORDER_HINT, ORDER_LIT, ORDER_PRAISE, ORDER_PROMPT, poemAuthor, poemTitle, READ_DONE, type Poem, type PoemQuestion,
} from '../questions/poem'
import { PlayIcon, SoundIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import { PickBoard } from './PickGame'
import type { BoardProps, GameDef } from './types'

type Props<K> = Omit<BoardProps<PoemQuestion>, 'q'> & { q: Extract<PoemQuestion, { kind: K }> }

/** 先听一遍：一句一句亮起来，读完再讲一句大意 */
function ReadPoem({ q, phase, onRight, replay }: Props<'read'>) {
  const { poem } = q
  const [line, setLine] = useState(-1)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    let active = true
    const start = setTimeout(async () => {
      setLine(-1)
      if (!(await say(poemTitle(poem))) || !active) return
      if (!(await say(poemAuthor(poem))) || !active) return
      for (let i = 0; i < poem.lines.length; i++) {
        setLine(i)
        if (!(await say(poem.lines[i])) || !active) return
      }
      setLine(-1)
      setFinished(true)
      void say(poem.meaning)
    }, replay ? 0 : 400)
    return () => { active = false; clearTimeout(start) }
  }, [poem, replay])

  return (
    <div className="poem-read">
      <div className="poem-scene" aria-hidden="true">{poem.scene.map((e, i) => <Picture key={i} emoji={e} />)}</div>
      <PoemCard poem={poem} lit={line} onLine={(i) => { sfx.tap(); setLine(i); setFinished(true); void say(poem.lines[i]) }} />
      <Tap label="读完了，做游戏" className={`big-round is-go ${finished ? 'is-ready' : 'is-waiting-for-poem'}`} disabled={!finished || phase === 'done'} onTap={() => { sfx.tap(); onRight() }}>
        <PlayIcon />
      </Tap>
    </div>
  )
}

function PoemCard({ poem, lit, onLine }: { poem: Poem; lit: number; onLine: (i: number) => void }) {
  return (
    <div className="poem-card">
      <h2>{poem.title}<small>{poem.author.replace('，', ' · ')}</small></h2>
      <div className="poem-lines">
        {poem.lines.map((text, i) => (
          <Tap key={text} label={text} className={`poem-line ${lit === i ? 'is-lit' : ''}`} onTap={() => onLine(i)}>{text}</Tap>
        ))}
      </div>
    </div>
  )
}

/** 给诗句排队：按顺序点；同一句点错两次就亮出来 */
function OrderPoem({ q, phase, onRight, onWrong }: Props<'order'>) {
  const [placed, setPlaced] = useState(0)
  const [misses, setMisses] = useState(0)
  const lit = misses >= 2

  const choose = async (i: number) => {
    sfx.tap()
    if (i !== placed) {
      setMisses(misses + 1)
      void onWrong(misses >= 1 ? ORDER_LIT : ORDER_HINT)
      return
    }
    sfx.snap()
    setPlaced(placed + 1)
    setMisses(0)
    // 最后一句念完再庆祝
    const heard = await say(q.poem.lines[i])
    if (placed + 1 === q.poem.lines.length && heard) onRight()
  }

  return (
    <div className="order">
      <ol className="order-slots" aria-label={q.poem.title}>
        {q.poem.lines.map((text, i) => <li key={text} className={i < placed ? 'is-filled' : ''}>{i < placed ? text : i + 1}</li>)}
      </ol>
      <div className="picks picks-verse has-stage">
        {q.shuffled.filter((i) => i >= placed).map((i) => (
          <div key={i} className="listen-row">
            <Tap label={`听一听：${q.poem.lines[i]}`} className="listen-button" onTap={() => { sfx.tap(); void say(q.poem.lines[i]) }}><SoundIcon /></Tap>
            <Tap
              label={q.poem.lines[i]} disabled={phase === 'done' || (lit && i !== placed)}
              className={`tile ${lit ? (i === placed ? 'is-glow' : 'is-dim') : ''}`} onTap={() => void choose(i)}
            >
              <span className="face-verse">{q.poem.lines[i]}</span>
            </Tap>
          </div>
        ))}
      </div>
    </div>
  )
}

function PoemBoard(props: BoardProps<PoemQuestion>) {
  const { q } = props
  if (q.kind === 'read') return <ReadPoem {...props} q={q} />
  if (q.kind === 'order') return <OrderPoem {...props} q={q} />
  return <PickBoard {...props} q={q} />
}

const poemGame = (age: Age): GameDef<PoemQuestion> => ({
  id: age === 5 ? 'poem5' : 'poem6',
  name: age === 5 ? '学古诗' : '读古诗',
  backdrop: 'meadow',
  generate: () => makePoemRound(age, 0)[0],
  makeRound: (rounds) => makePoemRound(age, rounds),
  key: (q) => q.key,
  prompt: (q) => (q.kind === 'read' ? poemTitle(q.poem) : q.kind === 'order' ? ORDER_PROMPT : q.prompt),
  praise: (q) => (q.kind === 'read' ? READ_DONE : q.kind === 'order' ? ORDER_PRAISE : q.praise),
  reveal: (q) => (q.kind === 'pick' ? q.reveal : null),
  readsItself: (q) => q.kind === 'read',
  isPractice: (q) => q.kind === 'read',
  isSelfRevealing: (q) => q.kind === 'order',
  Board: PoemBoard,
})

export const poem5Game = poemGame(5)
export const poem6Game = poemGame(6)
