import { useEffect, useState } from 'react'
import { say } from '../lib/speech'
import { GONE_ASK, GONE_HINT, GONE_LOOK, gonePraise, goneReveal, makeGone, type GoneQuestion } from '../questions/gone'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** 先看清楚，拉上幕布，再拉开时少了一样 */
function GoneBoard({ q, phase, onRight, onWrong, replay }: BoardProps<GoneQuestion>) {
  const [scene, setScene] = useState<'look' | 'cover' | 'guess'>('look')
  const [again, setAgain] = useState(0)
  const choice = useChoice(phase, q.answer, onRight, async () => {
    // 第一次答错，把东西再摆出来看一遍；第二次由外壳直接演示答案
    if (await onWrong(GONE_HINT)) setAgain((n) => n + 1)
  })

  useEffect(() => {
    if (phase !== 'ask') return
    let active = true
    void (async () => {
      setScene('look')
      await wait(300)
      if (!active || !(await say(GONE_LOOK)) || !active) return
      await wait(1200 + q.shown.length * 700)
      if (!active) return
      setScene('cover')
      await wait(1100)
      if (!active) return
      setScene('guess')
      void say(GONE_ASK)
    })()
    return () => { active = false }
    // 只在换题、重听、重看时重新开始
  }, [q, replay, again]) // eslint-disable-line react-hooks/exhaustive-deps

  const guessing = scene === 'guess' || phase !== 'ask'
  const items = guessing && phase !== 'done' ? q.left : guessing ? [...q.left, q.answer] : q.shown
  return (
    <>
      <div className={`stage-box ${scene === 'cover' && phase === 'ask' ? 'is-covered' : ''}`}>
        <div className="stage-items">
          {items.map((w) => <span key={w.word} className={w === q.answer && phase === 'done' ? 'is-back' : ''}><Picture emoji={w.emoji} /></span>)}
          {guessing && phase !== 'done' && <span className="is-open">?</span>}
        </div>
        <i className="curtain" /><i className="curtain is-right" />
      </div>
      <div className={`picks picks-picture has-stage ${guessing ? '' : 'is-hidden'}`}>
        {q.choices.map((w) => {
          const c = choice(w)
          return <Tap key={w.word} label={w.word} {...c} disabled={c.disabled || !guessing} className={`tile ${c.className}`}><Picture emoji={w.emoji} /></Tap>
        })}
      </div>
    </>
  )
}

export const goneGame: GameDef<GoneQuestion> = {
  id: 'gone',
  name: '谁不见了',
  backdrop: 'booth',
  generate: makeGone,
  key: (q) => q.answer.word,
  prompt: () => `${GONE_LOOK}|${GONE_ASK}`,
  praise: gonePraise,
  reveal: goneReveal,
  readsItself: () => true,
  Board: GoneBoard,
}
