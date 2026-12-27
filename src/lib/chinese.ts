const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

/** 0–100 的读法，用于朗读 */
export function numeral(n: number): string {
  if (n <= 10) return DIGITS[n]
  if (n === 100) return '一百'
  const tens = Math.floor(n / 10)
  return `${tens === 1 ? '' : DIGITS[tens]}十${n % 10 ? DIGITS[n % 10] : ''}`
}

/** 带量词时 2 读作“两” */
export const amount = (n: number, measure: string) => (n === 2 ? '两' : numeral(n)) + measure
