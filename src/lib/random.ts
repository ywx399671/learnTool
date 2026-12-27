export const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1))

export const pick = <T,>(list: readonly T[]): T => list[randInt(0, list.length - 1)]

export function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(0, i)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const sample = <T,>(list: readonly T[], n: number): T[] => shuffle(list).slice(0, n)
