import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import type { GameId, Level } from '../lib/state'
import { makeBond } from '../questions/bond'
import { makeCompare } from '../questions/compare'
import { makeColors, makeLetters, makeSentences, makeSizes, makeSpell, makeWords } from '../questions/english'
import { makeHanzi } from '../questions/hanzi'
import { makeLine } from '../questions/line'
import { makeMagic } from '../questions/magic'
import { makeMatrix } from '../questions/matrix'
import { makeOdd } from '../questions/odd'
import type { Face, PickQuestion, Stage } from '../questions/pick'
import { SoundIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Engine } from '../ui/Scene'
import { Shape } from '../ui/Shape'
import { Tap } from '../ui/Tap'
import type { Backdrop, BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

const BLOB = 'M50 10c16-8 22 8 34 14s8 20 6 30 0 24-14 28-18 12-32 8-18-2-26-14-14-18-8-32 6-22 18-26 12-2 22-8z'

function FaceView({ face }: { face: Face }) {
  switch (face.kind) {
    case 'picture': return <Picture emoji={face.emoji} />
    case 'sized': return <span className="face-sized" style={{ fontSize: `${face.scale}em` }}><Picture emoji={face.emoji} /></span>
    case 'spot': return <Picture emoji={face.emoji} />
    case 'heap': return <span className="face-heap">{Array.from({ length: face.n }, (_, i) => <Picture key={i} emoji={face.emoji} />)}</span>
    case 'ribbon': return <span className="face-ribbon" style={{ width: `${face.scale * 100}%`, background: face.hex }} />
    case 'tower': return <span className="face-tower">{Array.from({ length: face.n }, (_, i) => <i key={i} style={{ background: face.hex }} />)}</span>
    case 'word': return <span className="face-word">{face.text}</span>
    case 'pair': return <span className="face-pair">{face.emojis.map((e) => <Picture key={e} emoji={e} />)}</span>
    case 'group': return <span className="face-group">{Array.from({ length: face.n }, (_, i) => <Picture key={i} emoji={face.emoji} />)}</span>
    case 'text': return <span className={`face-text ${/[\u4e00-\u9fff]/.test(face.text) ? 'is-hanzi' : ''}`}>{face.text}</span>
    case 'verse': return <span className="face-verse">{face.text}</span>
    case 'shape': return <span className="face-shape" style={face.scale ? { scale: String(face.scale) } : undefined}><Shape id={face.shape} fill={face.hex} /></span>
    case 'blob': return <span className="face-shape"><svg viewBox="0 0 100 100" aria-hidden="true"><path d={BLOB} fill={face.hex} /></svg></span>
    case 'place': return (
      <span className={`face-place is-${face.where.replace(' ', '-')}`}>
        <Picture emoji={face.emoji} />
        <Picture emoji="table" />
      </span>
    )
  }
}

/** 选项上方的题目画面 */
function StageView({ stage, answer }: { stage: Stage; answer?: Face }) {
  switch (stage.kind) {
    case 'frame': return (
      <div className="ten-frame" style={{ '--cols': stage.total / 2 > 4 ? 5 : stage.total === 8 ? 4 : 5 } as React.CSSProperties}>
        {Array.from({ length: stage.total }, (_, i) => (
          <span key={i} className={i < stage.filled ? '' : 'is-open'}>{(i < stage.filled || answer) && <Picture emoji={stage.emoji} />}</span>
        ))}
      </div>
    )
    case 'matrix': return (
      <div className={`matrix matrix-${stage.cols}`}>
        {stage.cells.map((c, i) => (
          <span key={i} className={c ? '' : 'is-open'}>{c ? <Shape id={c.shape} fill={c.hex} /> : answer ? <FaceView face={answer} /> : '?'}</span>
        ))}
      </div>
    )
    case 'text': return <div className={`stage-text ${/[\u4e00-\u9fff]/.test(stage.text) ? 'is-hanzi' : ''}`}>{stage.text}</div>
    case 'picture': return <div className="stage-picture"><Picture emoji={stage.emoji} /></div>
    case 'side': return (
      <svg className={`side-arrow is-from-${stage.from}`} viewBox="0 0 300 60" aria-hidden="true"><path d="M20 12v36M20 30h236M236 10l28 20-28 20" /></svg>
    )
    case 'numbers': return (
      <div className="train numbers" style={{ '--cars': stage.cells.length + 1 } as React.CSSProperties}>
        <div className="train-row">
          <Engine />
          {stage.cells.map((n, i) => (
            <div key={i} className={`car ${n === null ? (answer ? 'is-filled' : 'is-empty') : ''}`}>
              <span className="car-load">{n ?? (answer?.kind === 'text' ? answer.text : '?')}</span>
              <span className="car-base" />
            </div>
          ))}
        </div>
        <div className="rail" />
      </div>
    )
    case 'spell': return (
      <div className="stage-spell">
        <Picture emoji={stage.emoji} />
        <span className={`spell-word ${/[\u4e00-\u9fff]/.test(stage.text) ? 'is-hanzi' : ''}`}>
          {[...stage.text].map((c, i) => <i key={i} className={c === '_' ? `is-gap ${answer ? 'is-filled' : ''}` : ''}>{c === '_' ? (answer ? stage.whole[i] : '') : c}</i>)}
        </span>
      </div>
    )
    case 'build': return (
      <div className="stage-build">
        <span>{stage.parts[0]}</span><b>+</b><span>{stage.parts[1]}</span><b>=</b>
        <span className={answer ? 'is-made' : 'is-open'}>{answer?.kind === 'text' ? answer.text : '?'}</span>
      </div>
    )
    case 'verse': return (
      <div className="verse-card">
        <h2>{stage.title}</h2>
        <p>{stage.text}</p>
        <p className={answer ? '' : 'is-open'}>{answer?.kind === 'verse' ? answer.text : '？'}</p>
      </div>
    )
  }
}

export function PickBoard({ q, phase, onRight, onWrong }: Omit<BoardProps<PickQuestion>, 'replay'>) {
  const choice = useChoice(phase, q.answer, onRight, (id) => void onWrong(q.choices.find((c) => c.id === id)!.hint))
  const answer = phase === 'done' ? q.choices.find((c) => c.id === q.answer)!.face : undefined
  const { kind } = q.choices[0].face
  return (
    <>
      {q.stage && <StageView stage={q.stage} answer={answer} />}
      <div className={`picks picks-${kind} picks-n${q.choices.length} ${q.stage ? 'has-stage' : ''}`}>
        {q.choices.map((c) => {
          const tile = <Tap key={c.id} label={c.label} {...choice(c.id)} className={`tile ${choice(c.id).className}`}><FaceView face={c.face} /></Tap>
          if (!c.listen) return tile
          return (
            <div key={c.id} className="listen-row">
              <Tap label={`听一听：${c.label}`} className="listen-button" onTap={() => { sfx.tap(); void say(c.listen!) }}><SoundIcon /></Tap>
              {tile}
            </div>
          )
        })}
      </div>
    </>
  )
}

const pickGame = (id: GameId, name: string, backdrop: Backdrop, generate: (level: Level) => PickQuestion): GameDef<PickQuestion> => ({
  id, name, backdrop, generate,
  key: (q) => q.key,
  prompt: (q) => q.prompt,
  praise: (q) => q.praise,
  reveal: (q) => q.reveal,
  Board: PickBoard,
})

export const oddGame = pickGame('odd', '找不同', 'booth', makeOdd)
export const wordsGame = pickGame('words', '英语单词', 'booth', makeWords)
export const colorsGame = pickGame('colors', '颜色数字', 'booth', makeColors)
export const bondGame = pickGame('bond', '凑一凑', 'booth', makeBond)
export const matrixGame = pickGame('matrix', '图形推理', 'booth', makeMatrix)
export const hanziGame = pickGame('hanzi', '认汉字', 'booth', makeHanzi)
export const lettersGame = pickGame('letters', '英语字母', 'booth', makeLetters)
export const compareGame = pickGame('compare', '比一比', 'booth', makeCompare)
export const sizesGame = pickGame('sizes', '大小形状', 'booth', makeSizes)
export const lineGame = pickGame('line', '数字火车', 'meadow', makeLine)
export const magicGame = pickGame('magic', '汉字魔法', 'booth', makeMagic)
export const spellGame = pickGame('spell', '拼单词', 'booth', makeSpell)
export const sentencesGame = pickGame('sentences', '英语句子', 'meadow', makeSentences)
