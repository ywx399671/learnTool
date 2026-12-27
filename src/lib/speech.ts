import { clipsAvailable, playClips } from './clips'
import { plainText } from '../voice/clauses'
import { getState } from './store'

// 优先播放提前配好的人声；播不了时才用系统语音
const synth: SpeechSynthesis | undefined = 'speechSynthesis' in window ? window.speechSynthesis : undefined
const RATE = 0.85

// 系统里同时有多种中文声音时，优先自然的普通话女声
const PREFERRED = /婷婷|Ting-?Ting|月|Yue|丽丽|Li-?li|语舒|Yu-?shu|Xiaoxiao|Huihui|Yaoyao/i
const NOVELTY = /Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i

function findVoice(): SpeechSynthesisVoice | undefined {
  const score = (v: SpeechSynthesisVoice) =>
    (v.localService ? 4 : 0) + (PREFERRED.test(v.name) ? 2 : 0) - (NOVELTY.test(v.name) ? 1 : 0)
  return synth
    ?.getVoices()
    .filter((v) => /^(zh|cmn)[-_](CN|Hans)/i.test(v.lang))
    .sort((a, b) => score(b) - score(a))[0]
}

/** 能念出题目，且家长没有关掉语音 */
export const canSpeak = () => getState().settings.voice && voiceSource() !== 'none'

export const voiceSource = (): 'clips' | 'system' | 'none' =>
  clipsAvailable() ? 'clips' : findVoice() ? 'system' : 'none'

export function onVoicesChanged(fn: () => void) {
  synth?.addEventListener?.('voiceschanged', fn)
  return () => synth?.removeEventListener?.('voiceschanged', fn)
}

let finishCurrent: ((completed: boolean) => void) | null = null

export function stopSpeaking() {
  finishCurrent?.(false)
  if (synth && (synth.speaking || synth.pending)) synth.cancel()
}

/** 朗读一句话。读完返回 true，被打断返回 false。关掉语音时按字数停顿。 */
export function say(text: string): Promise<boolean> {
  const wasBusy = !!synth && (synth.speaking || synth.pending)
  stopSpeaking()
  return new Promise((resolve) => {
    let timer = 0
    let starter = 0
    let stopSound = () => {}
    const active = () => finishCurrent === finish
    const finish = (completed: boolean) => {
      if (!active()) return
      finishCurrent = null
      clearTimeout(timer)
      clearTimeout(starter)
      if (!completed) stopSound()
      resolve(completed)
    }
    finishCurrent = finish

    if (!getState().settings.voice) {
      timer = window.setTimeout(() => finish(true), 350 + text.length * 60)
      return
    }

    const useSystemVoice = () => {
      if (!synth) {
        timer = window.setTimeout(() => finish(true), 350 + text.length * 60)
        return
      }
      const utterance = new SpeechSynthesisUtterance(plainText(text))
      utterance.lang = 'zh-CN'
      utterance.rate = RATE
      utterance.pitch = 1.1
      const voice = findVoice()
      if (voice) utterance.voice = voice
      utterance.onend = () => finish(true)
      utterance.onerror = () => finish(true)
      // Safari 偶尔不触发 onend，用超时兜底，避免卡在这一题
      timer = window.setTimeout(() => finish(true), 1500 + text.length * 420)
      // 刚取消过上一句时要隔一下，否则会被吞掉
      if (wasBusy) starter = window.setTimeout(() => synth.speak(utterance), 60)
      else synth.speak(utterance)
    }

    void playClips(text, active).then((playback) => {
      if (!active()) return
      if (!playback) return useSystemVoice()
      stopSound = playback.stop
      timer = window.setTimeout(() => finish(true), playback.seconds * 1000)
    })
  })
}

/** 在点击里调用一次，备用的系统语音之后才能随时发声 */
export function unlockSpeech() {
  if (!synth) return
  const silent = new SpeechSynthesisUtterance(' ')
  silent.volume = 0
  synth.speak(silent)
}
