import { audioContext } from './audio'
import { getState } from './store'

function tone(freq: number, at: number, length: number, type: OscillatorType, volume: number, slideTo?: number) {
  const ctx = audioContext()
  if (!ctx) return
  const t = ctx.currentTime + at
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

const guarded = (play: () => void) => () => {
  if (audioContext()?.state === 'running' && getState().settings.sfx) play()
}

export const sfx = {
  tap: guarded(() => tone(520, 0, 0.09, 'sine', 0.12, 700)),
  snap: guarded(() => tone(330, 0, 0.12, 'triangle', 0.2, 660)),
  // 答错只是低低的一声，不刺耳
  oops: guarded(() => tone(300, 0, 0.22, 'sine', 0.1, 220)),
  right: guarded(() => {
    tone(659, 0, 0.18, 'triangle', 0.18)
    tone(880, 0.11, 0.3, 'triangle', 0.18)
  }),
  win: guarded(() => {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.35, 'triangle', 0.18))
  }),
}
