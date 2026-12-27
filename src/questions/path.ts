import { sample } from '../lib/random'
import type { Level } from '../lib/state'

export type Dir = 'up' | 'down' | 'left' | 'right'
export interface PathQuestion {
  cols: number
  rows: number
  start: number
  goal: number
  /** 要先拿到的钥匙 */
  key?: number
  trees: number[]
  /** 一条最短的走法 */
  best: Dir[]
}

export const DIRS: Dir[] = ['up', 'left', 'right', 'down']
export const PATH_PROMPT = '点箭头，排好去星星那里的路，再点出发。'
export const PATH_KEY_PROMPT = '先拿钥匙，再去城堡。点箭头，排好要走的路。'
export const PATH_BUMP = '哎呀，走不过去。看看是哪一步错了。'
export const PATH_SHORT = '还没有走到，再想一想后面怎么走。'
export const PATH_NO_KEY = '城堡的门还锁着，要先去拿钥匙。'
export const PATH_SHOW = '跟着亮起来的箭头，点一点。'
export const PATH_PRAISE = '走到啦，你真会指路！'
export const pathLines = () => [PATH_PROMPT, PATH_KEY_PROMPT, PATH_BUMP, PATH_SHORT, PATH_NO_KEY, PATH_SHOW, PATH_PRAISE]

type Board = Omit<PathQuestion, 'best' | 'start' | 'goal' | 'key'>

/** 走一步到哪里；走不了返回 null */
export function move(b: Board, at: number, dir: Dir): number | null {
  const x = (at % b.cols) + (dir === 'left' ? -1 : dir === 'right' ? 1 : 0)
  const y = Math.floor(at / b.cols) + (dir === 'up' ? -1 : dir === 'down' ? 1 : 0)
  if (x < 0 || y < 0 || x >= b.cols || y >= b.rows) return null
  const next = y * b.cols + x
  return b.trees.includes(next) ? null : next
}

/** 最短的走法，走不到返回 null。avoid 是不能提前踩到的格子 */
export function shortest(b: Board, from: number, to: number, avoid?: number): Dir[] | null {
  const seen = new Set([from])
  let edge: { at: number; way: Dir[] }[] = [{ at: from, way: [] }]
  while (edge.length) {
    const next: typeof edge = []
    for (const { at, way } of edge) {
      if (at === to) return way
      for (const dir of DIRS) {
        const n = move(b, at, dir)
        if (n === null || n === avoid || seen.has(n)) continue
        seen.add(n)
        next.push({ at: n, way: [...way, dir] })
      }
    }
    edge = next
  }
  return null
}

const LEVELS: Record<Level, { cols: number; rows: number; trees: number; steps: [number, number]; key?: boolean }> = {
  1: { cols: 3, rows: 3, trees: 0, steps: [2, 3] },
  2: { cols: 4, rows: 3, trees: 2, steps: [3, 4] },
  3: { cols: 5, rows: 4, trees: 5, steps: [4, 6] },
  4: { cols: 5, rows: 4, trees: 4, steps: [5, 7], key: true },
}

/** 6 岁 箭头指路：先想好每一步，再让 JOJO 按箭头走，就是最简单的编程 */
export function makePath(level: Level): PathQuestion {
  const { cols, rows, trees: count, steps, key: needsKey } = LEVELS[level]
  for (;;) {
    const cells = sample(Array.from({ length: cols * rows }, (_, i) => i), count + 3)
    const [start, goal, third] = cells
    const b = { cols, rows, trees: cells.slice(3) }
    const key = needsKey ? third : undefined
    const best = key === undefined
      ? shortest(b, start, goal)
      : [shortest(b, start, key, goal), shortest(b, key, goal)].reduce<Dir[] | null>((all, part) => (all && part ? [...all, ...part] : null), [])
    if (!best || best.length < steps[0] || best.length > steps[1]) continue
    // 太直的路没有意思；第 1 级可以直走
    if (level > 1 && new Set(best).size < 2) continue
    return { ...b, start, goal, key, best }
  }
}

export const pathGoal = (q: PathQuestion) => (q.key === undefined ? '⭐' : '🏰')
export const pathKey = (q: PathQuestion) => [q.cols, q.start, q.goal, q.key, ...q.trees].join()
