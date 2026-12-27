/** 选择题通用格式：画面和台词都写成数据，新玩法不用再写界面 */
export type Face =
  | { kind: 'picture'; emoji: string }
  | { kind: 'pair'; emojis: string[] }
  | { kind: 'group'; emoji: string; n: number }
  | { kind: 'text'; text: string }
  | { kind: 'verse'; text: string }
  | { kind: 'shape'; shape: string; hex: string }
  | { kind: 'blob'; hex: string }
  | { kind: 'place'; emoji: string; where: string }

export type Stage =
  | { kind: 'frame'; total: number; filled: number; emoji: string }
  | { kind: 'matrix'; cols: number; cells: ({ shape: string; hex: string } | null)[] }
  | { kind: 'text'; text: string }
  | { kind: 'picture'; emoji: string }
  | { kind: 'verse'; title: string; text: string }

export interface Choice {
  id: string
  face: Face
  /** 给旁白和测试用的名字 */
  label: string
  /** 点错时说的话 */
  hint: string
  /** 有这一项时，选项旁边会多一个小喇叭，可以先听再选 */
  listen?: string
}

export interface PickQuestion {
  key: string
  prompt: string
  praise: string
  /** 连错两次后的讲解 */
  reveal: string
  choices: Choice[]
  answer: string
  stage?: Stage
}
