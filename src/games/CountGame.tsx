import { Fragment, useEffect, useState } from 'react'
import { numeral } from '../lib/chinese'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { countHint, countPraise, countPrompt, countReveal, makeCount, makeSum, type CountQuestion } from '../questions/count'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import { LINES } from '../voice/lines'
import type { BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

function CountBoard({ q, phase, onRight, onWrong }: BoardProps<CountQuestion>) {
  // 按点击顺序记录物品序号，角标就是数到几
  const [counted, setCounted] = useState<number[]>([])
  const choice = useChoice(phase, q.answer, onRight, (n) => { setCounted([]); void onWrong(countHint(n)) })
  const isGone = (i: number) => q.kind === 'sub' && i >= q.total - q.part

  useEffect(() => {
    if (phase !== 'reveal') return
    let active = true
    void (async () => {
      setCounted([])
      if (!(await say(LINES.countTogether)) || !active) return
      for (let i = 0; i < q.answer; i++) {
        setCounted((list) => [...list, i])
        if (!(await say(numeral(i + 1))) || !active) return
      }
      void say(countReveal(q))
    })()
    return () => { active = false }
  }, [phase, q])

  const tapItem = (i: number) => {
    if (counted.includes(i)) return
    sfx.tap()
    setCounted([...counted, i])
    void say(numeral(counted.length + 1))
  }

  const size = q.total <= 5 ? 'few' : 'many'
  // 点数时摆在五个一排的盘子里，空位也看得见
  const holes = q.kind === 'count' && !q.jitter.length ? (q.total <= 5 ? 5 : 10) - q.total : 0
  return (
    <>
      <div className={`count-items count-${size} ${q.jitter.length ? 'is-scattered' : ''} ${q.kind === 'count' && !q.jitter.length ? 'has-holes' : ''}`}>
        {Array.from({ length: q.total }, (_, i) => {
          const j = q.jitter[i]
          const order = counted.indexOf(i)
          return (
            <Fragment key={i}>
              {q.kind === 'add' && i === q.part && <span className="count-plus" aria-hidden="true">+</span>}
              <Tap
                label={isGone(i) ? `离开的${q.item.name}` : `${q.item.name} ${i + 1}`}
                className={`count-item ${isGone(i) ? 'is-gone' : ''} ${order >= 0 ? 'is-counted' : ''}`}
                style={j && { transform: `translate(${j.x * 18}%, ${j.y * 30}%) rotate(${j.r * 14}deg)` }}
                disabled={isGone(i) || phase !== 'ask'}
                onTap={() => tapItem(i)}
              >
                <Picture emoji={q.item.emoji} />
                {order >= 0 && <span className="count-badge">{order + 1}</span>}
              </Tap>
            </Fragment>
          )
        })}
        {Array.from({ length: holes }, (_, i) => <span key={`hole-${i}`} className="count-item" aria-hidden="true" />)}
      </div>
      {q.kind !== 'count' && (
        <p className="equation" aria-hidden="true">
          {q.kind === 'add' ? `${q.part} + ${q.total - q.part}` : `${q.total} − ${q.part}`} = {phase === 'done' ? q.answer : '?'}
        </p>
      )}
      <div className="choices">
        {q.choices.map((n) => (
          <Tap key={n} label={`数字${n}`} {...choice(n)} className={`tile tile-number ${choice(n).className}`}>{n}</Tap>
        ))}
      </div>
    </>
  )
}

export const countGame: GameDef<CountQuestion> = {
  id: 'count',
  name: '数一数',
  backdrop: 'booth',
  generate: makeCount,
  key: (q) => `${q.kind}-${q.total}-${q.part}`,
  prompt: countPrompt,
  praise: countPraise,
  reveal: () => null,
  Board: CountBoard,
}

export const sumGame: GameDef<CountQuestion> = { ...countGame, id: 'sum', name: '加减法', generate: makeSum }
