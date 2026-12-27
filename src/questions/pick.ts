/** 选择题通用格式：画面和台词都写成数据，新玩法不用再写界面 */
export type Face =
  | { kind: 'picture'; emoji: string }
  /** 同一种图片画成大小不同，scale 最大是 1 */
  | { kind: 'sized'; emoji: string; scale: number }
  /** 排成一排、不打乱的图片 */
  | { kind: 'spot'; emoji: string }
  | { kind: 'heap'; emoji: string; n: number }
  | { kind: 'ribbon'; hex: string; scale: number }
  | { kind: 'tower'; hex: string; n: number }
  | { kind: 'pair'; emojis: string[] }
  | { kind: 'group'; emoji: string; n: number }
  | { kind: 'text'; text: string }
  /** 整个英文单词 */
  | { kind: 'word'; text: string }
  | { kind: 'verse'; text: string }
  | { kind: 'shape'; shape: string; hex: string; scale?: number }
  | { kind: 'blob'; hex: string }
  | { kind: 'place'; emoji: string; where: string }

export type Stage =
  | { kind: 'frame'; total: number; filled: number; emoji: string }
  | { kind: 'matrix'; cols: number; cells: ({ shape: string; hex: string } | null)[] }
  | { kind: 'text'; text: string }
  | { kind: 'picture'; emoji: string }
  /** 从哪一边开始数 */
  | { kind: 'side'; from: 'left' | 'right' }
  /** 数字火车，null 是空着的车厢 */
  | { kind: 'numbers'; cells: (number | null)[] }
  /** 缺了一块的单词或词语，_ 是空着的地方；whole 是补好的样子 */
  | { kind: 'spell'; emoji: string; text: string; whole: string }
  /** 两个字合成一个字 */
  | { kind: 'build'; parts: string[] }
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
