let ctx: AudioContext | undefined

export const audioContext = () => ctx

/** 必须在用户点击时调用，iPad 才允许出声 */
export function unlockAudio() {
  try {
    // iPad 静音模式下也能播放（Safari 16.4+）
    const session = (navigator as { audioSession?: { type: string } }).audioSession
    if (session) session.type = 'playback'
    ctx ??= new AudioContext()
    if (ctx.state !== 'running') void ctx.resume().catch(() => {})
  } catch {
    // 没有声音也能玩
  }
}

/** 等音频真正可用；一直不可用时返回 undefined，由系统语音接手 */
export async function runningContext(): Promise<AudioContext | undefined> {
  if (!ctx) return undefined
  if (ctx.state !== 'running') {
    void ctx.resume().catch(() => {})
    for (let i = 0; i < 10 && (ctx.state as string) !== 'running'; i++) await new Promise((r) => setTimeout(r, 50))
  }
  return (ctx.state as string) === 'running' ? ctx : undefined
}
