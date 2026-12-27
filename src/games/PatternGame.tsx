import { makePattern, patternHint, patternPraise, patternPrompt, patternReveal, type PatternQuestion } from '../questions/pattern'
import { Picture } from '../ui/Picture'
import { Engine } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

function PatternBoard({ q, phase, onRight, onWrong }: BoardProps<PatternQuestion>) {
  const choice = useChoice(phase, q.answer, onRight, (p) => void onWrong(patternHint(p)))
  return (
    <>
      <div className={`train ${phase === 'done' ? 'is-leaving' : ''}`} style={{ '--cars': q.sequence.length + 1 } as React.CSSProperties}>
        <div className="train-row">
          <Engine />
          {q.sequence.map((item, i) => {
            const empty = i === q.blank && phase !== 'done'
            return (
              <div key={i} className={`car ${empty ? 'is-empty' : ''} ${i === q.blank && phase === 'done' ? 'is-filled' : ''}`}>
                <span className="car-load">{empty ? '?' : <Picture emoji={item.emoji} />}</span>
                <span className="car-base" />
              </div>
            )
          })}
        </div>
        <div className="rail" />
      </div>
      <div className="choices">
        {q.choices.map((c) => (
          <Tap key={c.name} label={c.name} {...choice(c)} className={`tile tile-load ${choice(c).className}`}>
            <Picture emoji={c.emoji} />
          </Tap>
        ))}
      </div>
    </>
  )
}

export const patternGame: GameDef<PatternQuestion> = {
  id: 'pattern',
  name: '找规律',
  backdrop: 'railway',
  generate: makePattern,
  key: (q) => q.sequence.map((i) => i.emoji).join('') + q.blank,
  prompt: patternPrompt,
  praise: patternPraise,
  reveal: patternReveal,
  Board: PatternBoard,
}
