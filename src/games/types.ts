import type { ComponentType } from 'react'
import type { GameId, Level } from '../lib/state'

/** ask：作答中；reveal：连错两次，正在演示答案；done：答对了 */
export type Phase = 'ask' | 'reveal' | 'done'

export interface BoardProps<Q> {
  q: Q
  phase: Phase
  onRight: () => void
  /** 传入提示语；读完后返回 true */
  onWrong: (hint: string) => Promise<boolean>
}

export interface GameDef<Q> {
  id: GameId
  name: string
  generate: (level: Level) => Q
  /** 用来避免同一关里出现重复的题 */
  key: (q: Q) => string
  prompt: (q: Q) => string
  praise: (q: Q) => string
  /** 连错两次后的讲解；返回 null 表示由题板自己讲 */
  reveal: (q: Q) => string | null
  /** 题板自己处理演示（拖拽类），不进入 reveal 阶段 */
  selfReveal?: boolean
  Board: ComponentType<BoardProps<Q>>
}
