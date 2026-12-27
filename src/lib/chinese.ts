const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

/** 0–10 的读法，用于朗读 */
export const numeral = (n: number) => DIGITS[n] ?? String(n)

/** 带量词时 2 读作“两” */
export const amount = (n: number, measure: string) => (n === 2 ? '两' : numeral(n)) + measure
