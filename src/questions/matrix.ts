import data from '../data/shapes.json'
import { randInt, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { PickQuestion } from './pick'

const PROMPT = '横着看，竖着看，空格里应该放哪一个？'
const HINT = '再看看，横着的颜色一样，竖着的形状一样。'
const REVEAL = '横着看，颜色一样。竖着看，形状一样。点一点亮起来的图形。'
const praise = (color: string, shape: string) => `答对啦！是${color}的${shape}。`

function colorsFor(n: number) {
  for (;;) {
    const list = sample(data.colors, n)
    if (!data.avoidTogether.some((bad) => bad.every((id) => list.some((c) => c.id === id)))) return list
  }
}

/** 图形推理：每一横排颜色相同，每一竖列形状相同，补上空着的一格 */
export function makeMatrix(level: Level): PickQuestion {
  const size = level <= 2 ? 2 : 3
  const colors = colorsFor(size)
  const shapes = sample(data.shapes, size)
  // 第 1、3 级空格在右下角，第 2、4 级可能在任何位置
  const blank = level % 2 ? size * size - 1 : randInt(0, size * size - 1)
  const at = (i: number) => ({ color: colors[Math.floor(i / size)], shape: shapes[i % size] })
  const target = at(blank)
  const id = (c: { color: { id: string }; shape: { id: string } }) => `${c.color.id}-${c.shape.id}`
  // 干扰项都出现在图里：颜色对形状错、形状对颜色错
  const wrong = shuffle(Array.from({ length: size * size }, (_, i) => at(i)).filter((c) => id(c) !== id(target)))
  const near = wrong.filter((c) => c.color === target.color || c.shape === target.shape)
  const others = [...near, ...wrong.filter((c) => !near.includes(c))].slice(0, size === 2 ? 2 + (level - 1) : 3)
  return {
    key: `${id(target)}-${blank}-${size}`,
    prompt: PROMPT,
    praise: praise(target.color.name, target.shape.name),
    reveal: REVEAL,
    answer: id(target),
    stage: {
      kind: 'matrix', cols: size,
      cells: Array.from({ length: size * size }, (_, i) => (i === blank ? null : { shape: at(i).shape.id, hex: at(i).color.hex })),
    },
    choices: shuffle([target, ...others]).map((c) => ({
      id: id(c), label: `${c.color.name}的${c.shape.name}`, face: { kind: 'shape', shape: c.shape.id, hex: c.color.hex }, hint: HINT,
    })),
  }
}

export const matrixLines = () => [PROMPT, HINT, REVEAL, ...data.colors.flatMap((c) => data.shapes.map((s) => praise(c.name, s.name)))]
