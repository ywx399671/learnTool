import data from '../data/shapes.json'
import { pick, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'

export type ColorDef = (typeof data.colors)[number]
export type ShapeDef = (typeof data.shapes)[number]
export interface Piece { id: number; color: ColorDef; shape: ShapeDef }
export type Bin = Piece
export interface ShapesQuestion { bins: Bin[]; pieces: Piece[] }

/** 红绿色弱的孩子分不清的颜色不同时出现 */
function twoColors(): ColorDef[] {
  for (;;) {
    const pair = sample(data.colors, 2)
    const clash = data.avoidTogether.some((bad) => pair.every((c) => bad.includes(c.id)))
    if (!clash) return pair
  }
}

export const fits = (piece: Piece, bin: Bin) => bin.color.id === piece.color.id && bin.shape.id === piece.shape.id

/** 5 岁 形状颜色：颜色和形状都要对得上，盒子和图形逐级变多 */
export function makeShapes(level: Level): ShapesQuestion {
  const colors = twoColors()
  const shapes = sample(data.shapes, 2)
  const combos = shuffle(colors.flatMap((color) => shapes.map((shape) => ({ color, shape }))))
  const bins = combos.slice(0, level === 1 ? 2 : level === 2 ? 3 : 4)
  const count = level === 1 ? 4 : level === 2 ? 5 : level === 3 ? 5 : 6
  const pieces = [...bins, ...Array.from({ length: count - bins.length }, () => pick(bins))]
  return { bins: bins.map((b, id) => ({ ...b, id })), pieces: shuffle(pieces).map((p, id) => ({ ...p, id })) }
}

export const SHAPES_PROMPT = '看清楚颜色和形状，把它们送回家。'
export const SHAPES_HINT = '再看看，颜色和形状都要一样。'
export const shapesReveal = (p: Piece) => `看，${p.color.name}的${p.shape.name}放在这里。`
export const binLine = (bin: Bin) => `这是${binName(bin)}的盒子。`
export const binName = (bin: Bin) => `${bin.color.name}的${bin.shape.name}`
export const SHAPES_PRAISE = '全部放好啦，摆得真整齐！'
