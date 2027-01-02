/**
 * 台词里用 | 分隔的每一截是一段录音。只在组合太多时才拆（比如“这里有五个苹果，|又来了两个……”）；
 * 太短的词单独配音会念不清楚，所以每截都要是完整的句子。
 */
export interface Clause { key: string; text: string; pause: number }

const PAUSES: Record<string, number> = { '，': 0.04, '：': 0.2, '。': 0.22, '！': 0.18, '？': 0.25, '.': 0.25, '!': 0.25, '?': 0.3 }

export const splitClauses = (line: string): Clause[] =>
  line.split('|').filter(Boolean).map((text) => ({
    key: text.replace(/[，：。！？《》.,!?]/g, ''),
    text,
    pause: PAUSES[text.slice(-1)] ?? 0.15,
  }))

/** 显示成文字或交给系统语音时用 */
export const plainText = (line: string) => line.replaceAll('|', '')

/** 把一句话分成中文和英文几段，好用各自的语音念。单个字母（x = 3）跟着中文念 */
export function splitLanguages(line: string): { text: string; english: boolean }[] {
  const parts: { text: string; english: boolean }[] = []
  for (const piece of line.split(/([A-Za-z][A-Za-z0-9 ,.'!?;:\-\n]*)/)) {
    if (!/[\p{L}\p{N}]/u.test(piece)) continue
    const english = /[A-Za-z]{2}|^I /.test(piece)
    const last = parts[parts.length - 1]
    if (last && last.english === english) last.text += piece
    else parts.push({ text: piece, english })
  }
  return parts.length ? parts : [{ text: line, english: false }]
}
