import { get, set } from 'idb-keyval'
import { useSyncExternalStore } from 'react'
import { choosePet, feedPet, foodFor, type PetId } from './pets'
import {
  addUsage, applyAnswer, chooseSticker, initialState, normalize, REST_MS,
  type AppState, type GameId, type Level,
} from './state'

// 存档位置沿用旧名字，改了会丢掉已有的进度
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

export interface Reward { sticker: string; isNew: boolean; food: number }

/** 一关做完：发贴纸和宠物的食物。misses 是这一关没有一次答对的题数 */
export function completeRound(id: GameId, misses: number): Reward {
  const sticker = chooseSticker(state.stickers)
  const isNew = !state.stickers[sticker]
  const food = foodFor(misses, !isNew)
  const progress = state.games[id]
  update({
    ...state,
    games: { ...state.games, [id]: { ...progress, rounds: progress.rounds + 1 } },
    // 重复的贴纸换成食物，不再累加
    stickers: isNew ? { ...state.stickers, [sticker]: 1 } : state.stickers,
    pets: { ...state.pets, food: state.pets.food + food },
  })
  return { sticker, isNew, food }
}

export const adoptPet = (id: PetId) => update({ ...state, pets: choosePet(state.pets, id) })
export const feed = () => update({ ...state, pets: feedPet(state.pets) })

export function changeSettings(patch: Partial<AppState['settings']>) {
  update({ ...state, settings: { ...state.settings, ...patch } })
}

export function setLevel(id: GameId, level: Level) {
  update({ ...state, games: { ...state.games, [id]: { ...state.games[id], level, rightStreak: 0, wrongStreak: 0 } } })
}

export const trackUsage = (seconds: number) => update(addUsage(state, seconds, new Date()))

export const startRest = () =>
  update({ ...state, usage: { ...state.usage, sessionSeconds: 0, restUntil: Date.now() + REST_MS } })

export const endRest = () => update({ ...state, usage: { ...state.usage, sessionSeconds: 0, restUntil: 0 } })

export const replaceState = (raw: unknown) => update(normalize(raw))

/** 清空练习记录、贴纸和宠物，保留家长的设置 */
export function resetProgress() {
  const { settings } = state
  update({ ...initialState(), settings })
}
