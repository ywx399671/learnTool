import data from '../data/shapes.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export type ColorDef = (typeof data.colors)[number]
export type ShapeDef = (typeof data.shapes)[number]
export type SortRule = 'color' | 'shape' | 'both'
export interface Piece { id: number; color: ColorDef; shape: ShapeDef }
export interface Bin { id: number; color?: ColorDef; shape?: ShapeDef }
export interface ShapesQuestion { rule: SortRule; bins: Bin[]; pieces: Piece[] }

/** 红绿色弱的孩子分不清的颜色不同时出现 */
function twoColors(): ColorDef[] {
  for (;;) {
    const pair = sample(data.colors, 2)
    const clash = data.avoidTogether.some((bad) => pair.every((c) => bad.includes(c.id)))
    if (!clash) return pair
  }
}

export const fits = (piece: Piece, bin: Bin) =>
  (!bin.color || bin.color.id === piece.color.id) && (!bin.shape || bin.shape.id === piece.shape.id)

export function makeShapes(level: Level): ShapesQuestion {
  const colors = twoColors()
  const shapes = sample(data.shapes, 2)
  let rule: SortRule
  let bins: Omit<Bin, 'id'>[]
  let pieces: Omit<Piece, 'id'>[]

  if (level === 1) {
    rule = 'color'
    bins = colors.map((color) => ({ color }))
    const extra = pick(colors)
    pieces = [...colors, extra, pick(colors)].map((color) => ({ color, shape: shapes[0] }))
  } else if (level === 2) {
    rule = 'shape'
    bins = shapes.map((shape) => ({ shape }))
    pieces = [...shapes, pick(shapes), pick(shapes)].map((shape) => ({ shape, color: pick(colors) }))
  } else {
    rule = 'both'
    const combos = shuffle(colors.flatMap((color) => shapes.map((shape) => ({ color, shape }))))
    const used = combos.slice(0, level === 3 ? 3 : 4)
    bins = used
    pieces = [...used, pick(used), ...(level === 4 ? [pick(used)] : [])].map((c) => ({ ...c }))
  }
  return {
    rule,
    bins: bins.map((b, id) => ({ ...b, id })),
    pieces: shuffle(pieces).map((p, id) => ({ ...p, id })),
  }
}

const describePiece = (rule: SortRule, p: Piece) =>
  rule === 'color' ? `${p.color.name}的` : rule === 'shape' ? p.shape.name : `${p.color.name}的${p.shape.name}`

export const shapesPrompt = (q: ShapesQuestion) =>
  ({
    color: '按颜色分一分，把一样颜色的放在一起。',
    shape: '按形状分一分，把一样形状的放在一起。',
    both: '看清楚颜色和形状，把它们送回家。',
  })[q.rule]

export const shapesHint = (rule: SortRule) =>
  ({ color: '再看看，它是什么颜色？', shape: '再看看，它是什么形状？', both: '再看看，颜色和形状都要一样。' })[rule]

export const binLine = (bin: Bin) => `这是${binName(bin)}的盒子。`
export const binName = (bin: Bin) => [bin.color?.name, bin.shape?.name].filter(Boolean).join('的')
export const shapesReveal = (rule: SortRule, p: Piece) => `看，${describePiece(rule, p)}放在这里。`
export const SHAPES_PRAISE = '全部放好啦，摆得真整齐！'
