import { get, set } from 'idb-keyval'
import { useSyncExternalStore } from 'react'
import {
  addUsage, applyAnswer, chooseSticker, initialState, normalize, REST_MS, startLevel,
  type AgeBand, type AppState, type GameId, type Level,
} from './state'

const KEY = 'jiujiu-park'
let state = initialState()
let storageOk = true
const listeners = new Set<() => void>()

export const getState = () => state
export const isStorageOk = () => storageOk

function update(next: AppState) {
  state = next
  listeners.forEach((fn) => fn())
  save()
}

/**
 * 两处都存：有些第三方应用的内置浏览器打开本地文件时，IndexedDB 不可用，
 * 甚至一直没有回应，这时靠 localStorage。
 */
function save() {
  let local = true
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    local = false
  }
  if (local) storageOk = true
  void withTimeout(Promise.resolve().then(() => set(KEY, state))).then(
    () => { storageOk = true },
    () => { storageOk = local },
  )
}

const withTimeout = <T,>(work: Promise<T>) =>
  Promise.race([work, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 2000))])

function readLocal(): unknown {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

export async function loadState() {
  const saved = await withTimeout(Promise.resolve().then(() => get<unknown>(KEY))).catch(() => undefined)
  state = normalize(saved ?? readLocal())
  save()
  // 请求系统不要自动清理进度
  void navigator.storage?.persist?.().catch(() => {})
}

export function useAppState(): AppState {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn) },
    getState,
  )
}

export function recordAnswer(id: GameId, firstTry: boolean) {
  const progress = applyAnswer(state.games[id], firstTry, state.settings.autoLevel)
  update({ ...state, games: { ...state.games, [id]: progress } })
}

export function completeRound(id: GameId): string {
  const sticker = chooseSticker(state.stickers)
  const progress = state.games[id]
  update({
    ...state,
    games: { ...state.games, [id]: { ...progress, rounds: progress.rounds + 1 } },
    stickers: { ...state.stickers, [sticker]: (state.stickers[sticker] ?? 0) + 1 },
  })
  return sticker
}

export function changeSettings(patch: Partial<AppState['settings']>) {
  update({ ...state, settings: { ...state.settings, ...patch } })
}

export function setLevel(id: GameId, level: Level) {
  update({ ...state, games: { ...state.games, [id]: { ...state.games[id], level, rightStreak: 0, wrongStreak: 0 } } })
}

export function setAgeBand(ageBand: AgeBand) {
  const level = startLevel(ageBand)
  const reset = (id: GameId) => ({ ...state.games[id], level, rightStreak: 0, wrongStreak: 0 })
  update({
    ...state,
    settings: { ...state.settings, ageBand },
    games: { count: reset('count'), shapes: reset('shapes'), listen: reset('listen'), pattern: reset('pattern') },
  })
}

export const trackUsage = (seconds: number) => update(addUsage(state, seconds, new Date()))

export const startRest = () =>
  update({ ...state, usage: { ...state.usage, sessionSeconds: 0, restUntil: Date.now() + REST_MS } })

export const endRest = () => update({ ...state, usage: { ...state.usage, sessionSeconds: 0, restUntil: 0 } })

export const replaceState = (raw: unknown) => update(normalize(raw))

/** 清空练习记录和贴纸，保留家长的设置 */
export function resetProgress() {
  const { settings } = state
  update({ ...initialState(), settings })
  setAgeBand(settings.ageBand)
}
