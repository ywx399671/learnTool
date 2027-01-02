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
  /** 每点一次“再听一遍”加 1，给自己朗读的题板用 */
  replay: number
}

/** booth：室内小摊，颜色跟着科目；meadow：乐园外面的草地 */
export type Backdrop = 'booth' | 'meadow'

export interface GameDef<Q> {
  id: GameId
  name: string
  backdrop: Backdrop
  generate: (level: Level) => Q
  /** 一关的题目有先后关系时（先读诗再做题），一次出齐；rounds 是已完成的关数 */
  makeRound?: (rounds: number) => Q[]
  /** 用来避免同一关里出现重复的题 */
  key: (q: Q) => string
  prompt: (q: Q) => string
  praise: (q: Q) => string
  /** 连错两次后的讲解；返回 null 表示由题板自己讲 */
  reveal: (q: Q) => string | null
  /** 题板自己处理演示（拖拽类），不进入 reveal 阶段 */
  selfReveal?: boolean
  /** 同一个游戏里只有部分题自己演示时用 */
  isSelfRevealing?: (q: Q) => boolean
  /** 这道题由题板自己朗读，外壳不念题目 */
  readsItself?: (q: Q) => boolean
  /** 只是学习、不算成绩的题 */
  isPractice?: (q: Q) => boolean
  /** 题目已经写在题板上，没有声音时不用再显示一遍 */
  showsText?: boolean
  Board: ComponentType<BoardProps<Q>>
}
