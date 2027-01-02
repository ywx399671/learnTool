import { useState } from 'react'
import { sfx } from '../lib/sfx'
import { canSpeak, say } from '../lib/speech'
import type { GameId } from '../lib/state'
import { spoken, type PrimaryGame, type Quiz } from '../primary/quiz'
import { SoundIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

type Props<K> = Omit<BoardProps<Quiz>, 'q' | 'replay'> & { q: Extract<Quiz, { kind: K }> }
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

/** 把 3/4 画成上下的分数 */
const Rich = ({ text }: { text: string }) => text.split(/(\d+\/\d+)/).map((t, i) => {
  if (i % 2 === 0) return t
  const [top, bottom] = t.split('/')
  return <span key={i} className="frac" role="img" aria-label={`${bottom}分之${top}`}><i>{top}</i><i>{bottom}</i></span>
})

const Clock = ({ time: [h, m] }: { time: [number, number] }) => (
  <svg className="quiz-clock" viewBox="0 0 200 200" role="img" aria-label="钟面">
    <circle cx="100" cy="100" r="92" fill="#fff" stroke="var(--main)" strokeWidth="12" />
    {Array.from({ length: 60 }, (_, i) => <path key={i} d={i % 5 ? 'M100 14v5' : 'M100 14v9'} stroke="var(--ink)" strokeWidth={i % 5 ? 1.5 : 4} transform={`rotate(${i * 6} 100 100)`} />)}
    {Array.from({ length: 12 }, (_, i) => {
      const a = ((i + 1) * Math.PI) / 6
      return <text key={i} x={100 + 64 * Math.sin(a)} y={108 - 64 * Math.cos(a)} textAnchor="middle" fontSize="22" fill="var(--ink)">{i + 1}</text>
    })}
    <path d="M100 100V56" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" transform={`rotate(${h * 30 + m / 2} 100 100)`} />
    <path d="M100 100V32" stroke="var(--red)" strokeWidth="5" strokeLinecap="round" transform={`rotate(${m * 6} 100 100)`} />
    <circle cx="100" cy="100" r="7" fill="var(--ink)" />
  </svg>
)

function Choose({ q, phase, onRight, onWrong }: Props<'choose'>) {
  const choice = useChoice(phase, q.answer, onRight, () => void onWrong(q.hint))
  const longest = Math.max(...q.choices.map((c) => [...c].reduce((n, ch) => n + (/[\u2e80-\uffef]/.test(ch) ? 1 : 0.56), 0)))
  return (
    <div className={`quiz-choices ${q.pictures ? 'is-pictures' : longest > 9 ? 'is-long' : ''}`}>
      {q.choices.map((c) => <Tap key={c} label={c} {...choice(c)} className={`tile ${choice(c).className}`}>{q.pictures ? <Picture emoji={q.pictures[c]} /> : <span><Rich text={c} /></span>}</Tap>)}
    </div>
  )
}

/** 连错两次后亮出答案，看完讲解再点“知道了” */
const GotIt = ({ onTap }: { onTap: () => void }) => <Tap label="知道了" className="quiz-ok is-wide" onTap={() => { sfx.tap(); onTap() }}>知道了</Tap>

function Type({ q, phase, onRight, onWrong }: Props<'type'>) {
  const [typed, setTyped] = useState('')
  const check = () => {
    if (!typed || phase !== 'ask') return
    if (Number(typed) === Number(q.answer)) return onRight()
    setTyped('')
    void onWrong(q.hint)
  }
  const press = (k: string) => {
    sfx.tap()
    if (typed.length < 8 && !(k === '.' && (!typed || typed.includes('.')))) setTyped(typed + k)
  }
  return (
    <div className="quiz-type">
      <output className={`quiz-typed ${phase === 'ask' ? '' : 'is-lit'}`} aria-label="填的数">{phase === 'ask' ? typed || ' ' : q.answer}</output>
      {phase === 'reveal' ? <GotIt onTap={onRight} /> : (
        <div className={`quiz-keys ${q.dot ? 'has-dot' : ''}`}>
          {[...KEYS, ...(q.dot ? ['.'] : [])].map((k) => <Tap key={k} label={k === '.' ? '小数点' : k} disabled={phase !== 'ask'} className="quiz-key" onTap={() => press(k)}>{k}</Tap>)}
          <Tap label="删掉一个" disabled={phase !== 'ask'} className="quiz-key is-word" onTap={() => { sfx.tap(); setTyped(typed.slice(0, -1)) }}>删除</Tap>
          <Tap label="确定" disabled={phase !== 'ask' || !typed} className="quiz-ok" onTap={check}>确定</Tap>
        </div>
      )}
    </div>
  )
}

function Order({ q, phase, onRight, onWrong }: Props<'order'>) {
  const [placed, setPlaced] = useState<number[]>([])
  const lines = q.gap === '\n'
  const put = (i: number) => {
    sfx.snap()
    const next = [...placed, i]
    setPlaced(next)
    if (next.length < q.parts.length) return
    if (next.map((n) => q.parts[n]).join(q.gap) === q.answer) return onRight()
    setTimeout(() => setPlaced([]), 700)
    void onWrong(q.hint)
  }
  return (
    <div className={`quiz-order ${lines ? 'is-lines' : ''}`}>
      <div className={`quiz-row ${phase === 'ask' ? '' : 'is-lit'}`} aria-label="排好的">
        {phase === 'reveal' ? <p>{q.answer}</p> : placed.map((i) => (
          <Tap key={i} label={`拿回：${q.parts[i]}`} disabled={phase !== 'ask' || placed.length === q.parts.length} className="quiz-chip" onTap={() => { sfx.tap(); setPlaced(placed.filter((n) => n !== i)) }}>{q.parts[i]}</Tap>
        ))}
      </div>
      {phase === 'reveal' ? <GotIt onTap={onRight} /> : (
        <div className="quiz-pool">
          {q.parts.map((part, i) => <Tap key={i} label={part} disabled={placed.includes(i) || phase !== 'ask'} className={`quiz-chip ${placed.includes(i) ? 'is-used' : ''}`} onTap={() => put(i)}>{part}</Tap>)}
        </div>
      )}
    </div>
  )
}

/** 先点左边，再点右边；配对了就留在那里。点错不会亮答案，全部配完才算做完 */
function Match({ q, phase, onRight, onWrong }: Props<'match'>) {
  const [picked, setPicked] = useState<string | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [miss, setMiss] = useState<string | null>(null)
  const answer = (right: string) => {
    if (!picked) return
    if (q.pairs[picked] !== right) {
      setMiss(right)
      setTimeout(() => setMiss(null), 500)
      return void onWrong(q.hint)
    }
    sfx.snap()
    const next = [...done, picked]
    setDone(next)
    setPicked(null)
    if (next.length === q.left.length) return onRight()
    void say(picked)
  }
  return (
    <div className="quiz-match">
      <div>{q.left.map((l, i) => {
        const matched = done.indexOf(l)
        return <Tap key={l} label={l} current={picked === l} disabled={matched >= 0 || phase !== 'ask'} className={`tile ${matched >= 0 ? `is-pair pair-${i}` : picked === l ? 'is-picked' : ''}`} onTap={() => { sfx.tap(); setPicked(l); void say(l) }}><span>{l}</span></Tap>
      })}</div>
      <div>{q.right.map((r) => {
        const owner = q.left.findIndex((l) => q.pairs[l] === r)
        const matched = done.includes(q.left[owner])
        return <Tap key={r} label={r} disabled={matched || !picked || phase !== 'ask'} className={`tile ${matched ? `is-pair pair-${owner}` : miss === r ? 'is-wobble' : ''}`} onTap={() => answer(r)}>{q.pictures ? <Picture emoji={q.pictures[r]} /> : <span>{r}</span>}</Tap>
      })}</div>
    </div>
  )
}

/** 听力题：大喇叭可以反复听；听不清或没有声音时看文字 */
function Listen({ text, cover, open }: { text: string; cover: string; open: boolean }) {
  const [peek, setPeek] = useState(() => !canSpeak())
  return (
    <div className="quiz-listen">
      <Tap label="再听一遍英语" className="quiz-speaker" onTap={() => { sfx.tap(); void say(text) }}><SoundIcon /></Tap>
      {open ? <p className="quiz-heard">{text}</p> : peek ? <p className="quiz-heard">{cover}</p> : <Tap label="看提示" className="quiz-peek" onTap={() => { sfx.tap(); setPeek(true) }}>听不清？看提示</Tap>}
    </div>
  )
}

function QuizBoard({ q, ...rest }: BoardProps<Quiz>) {
  return (
    <div className={`quiz ${q.passage ? 'has-passage' : ''}`}>
      <div className="quiz-card">
        {q.passage && (
          <div className="quiz-passage">
            <Tap label="听短文" className="quiz-speaker is-small" onTap={() => { sfx.tap(); void say(q.passage!) }}><SoundIcon /></Tap>
            <p>{q.passage}</p>
          </div>
        )}
        <p className="quiz-ask"><Rich text={q.ask} /></p>
        {q.clock && <Clock time={q.clock} />}
        {q.listen && <Listen text={q.listen} cover={q.cover ?? q.listen} open={rest.phase !== 'ask'} />}
        {q.show && <p className={`quiz-show ${/[\u4e00-\u9fff]/.test(q.show) || q.show.length > 22 ? 'is-words' : ''} ${q.show.length < 5 ? 'is-big' : ''}`}><Rich text={q.show} /></p>}
        {rest.phase !== 'ask' && <p className="quiz-why" role="status"><Rich text={q.why} /></p>}
      </div>
      {q.kind === 'choose' ? <Choose {...rest} q={q} /> : q.kind === 'type' ? <Type {...rest} q={q} /> : q.kind === 'match' ? <Match {...rest} q={q} /> : <Order {...rest} q={q} />}
    </div>
  )
}

export const quizGame = (id: GameId, { name, make }: PrimaryGame): GameDef<Quiz> => ({
  id, name, backdrop: 'booth', generate: make,
  key: (q) => q.key,
  prompt: (q) => spoken([q.ask, q.show, q.listen].filter(Boolean).join('，')),
  praise: (q) => spoken(`答对啦！${q.why}`),
  reveal: (q) => spoken(q.why),
  showsText: true,
  // 配对题没有单一答案可亮，配完为止
  isSelfRevealing: (q) => q.kind === 'match',
  Board: QuizBoard,
})
