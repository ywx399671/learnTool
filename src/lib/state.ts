import stickerList from '../data/stickers.json'
import { freshPets, FULL, PET_IDS, type PetState } from './pets'

const PRESCHOOL_IDS = [
  'count', 'shapes', 'pattern', 'odd', 'listen', 'poem5', 'words', 'colors',
  'sum', 'bond', 'sudoku', 'matrix', 'hanzi', 'poem6', 'letters', 'sentences',
  'compare', 'gone', 'story', 'sizes', 'line', 'path', 'magic', 'spell',
] as const
export const PRIMARY_GRADES = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'] as const
const SUBJECTS = ['math', 'logic', 'chinese', 'english'] as const
export type PrimaryGradeId = (typeof PRIMARY_GRADES)[number]
export type PreschoolId = (typeof PRESCHOOL_IDS)[number]
export type PrimaryId = `${PrimaryGradeId}-${(typeof SUBJECTS)[number]}-${1 | 2}` | `${PrimaryGradeId}-english-${3 | 4 | 5 | 6}`
export type GameId = PreschoolId | PrimaryId
export const GAME_IDS: GameId[] = [
  ...PRESCHOOL_IDS,
  ...PRIMARY_GRADES.flatMap((g) => [
    ...SUBJECTS.flatMap((s) => ([1, 2] as const).map((n) => `${g}-${s}-${n}` as const)),
    ...([3, 4, 5, 6] as const).map((n) => `${g}-english-${n}` as const),
  ]),
]
export type Level = 1 | 2 | 3 | 4

export const SESSION_OPTIONS = [10, 15, 20, 30, 0] as const // 0 = 不提醒
export const REST_MS = 10 * 60_000
const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/

export interface GameProgress {
  level: Level
  rightStreak: number
  wrongStreak: number
  rounds: number
  questions: number
  firstTry: number
}

export interface AppState {
  version: 2
  settings: {
    autoLevel: boolean
    sessionMinutes: number
    voice: boolean
    sfx: boolean
  }
  games: Record<GameId, GameProgress>
  stickers: Record<string, number>
  pets: PetState
  usage: {
    days: Record<string, number>
    sessionSeconds: number
    lastActiveAt: number
    restUntil: number
  }
}

const freshProgress = (): GameProgress => ({
  level: 1, rightStreak: 0, wrongStreak: 0, rounds: 0, questions: 0, firstTry: 0,
})

export function initialState(): AppState {
  return {
    version: 2,
    settings: { autoLevel: true, sessionMinutes: 15, voice: true, sfx: true },
    games: Object.fromEntries(GAME_IDS.map((id) => [id, freshProgress()])) as Record<GameId, GameProgress>,
    stickers: {},
    pets: freshPets(),
    usage: { days: {}, sessionSeconds: 0, lastActiveAt: 0, restUntil: 0 },
  }
}

/** 连对 3 题升一级，连错 2 题降一级 */
export function applyAnswer(p: GameProgress, firstTry: boolean, auto: boolean): GameProgress {
  const next = {
    ...p,
    questions: p.questions + 1,
    firstTry: p.firstTry + (firstTry ? 1 : 0),
    rightStreak: firstTry ? p.rightStreak + 1 : 0,
    wrongStreak: firstTry ? 0 : p.wrongStreak + 1,
  }
  if (next.rightStreak >= 3) {
    next.rightStreak = 0
    if (auto && next.level < 4) next.level = (next.level + 1) as Level
  }
  if (next.wrongStreak >= 2) {
    next.wrongStreak = 0
    if (auto && next.level > 1) next.level = (next.level - 1) as Level
  }
  return next
}

/** 先发没有的贴纸，集齐后才会重复 */
export function chooseSticker(owned: Record<string, number>, random = Math.random): string {
  const missing = stickerList.filter((s) => !owned[s.id])
  const pool = missing.length ? missing : stickerList
  return pool[Math.floor(random() * pool.length)].id
}

export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function addUsage(state: AppState, seconds: number, now: Date): AppState {
  const { usage } = state
  // 离开超过休息时长后，重新计时
  const continued = now.getTime() - usage.lastActiveAt < REST_MS
  const key = dayKey(now)
  const days = { ...usage.days, [key]: (usage.days[key] ?? 0) + seconds }
  for (const old of Object.keys(days).sort().slice(0, -60)) delete days[old]
  return {
    ...state,
    usage: {
      ...usage,
      days,
      sessionSeconds: (continued ? usage.sessionSeconds : 0) + seconds,
      lastActiveAt: now.getTime(),
    },
  }
}

export function restRemaining(state: AppState, now: number): number {
  const left = state.usage.restUntil - now
  // 系统时间被改动时不要把孩子锁在休息页
  return left > 0 && left <= REST_MS ? left : 0
}

export const sessionIsOver = (state: AppState, now: number) =>
  state.settings.sessionMinutes > 0 &&
  now - state.usage.lastActiveAt < REST_MS &&
  state.usage.sessionSeconds >= state.settings.sessionMinutes * 60

type Raw = Record<string, unknown>
const obj = (v: unknown): Raw => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Raw) : {})
const count = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0)
const flag = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback)

export const looksLikeBackup = (raw: unknown) => {
  const r = obj(raw)
  return (r.version === 1 || r.version === 2) && 'settings' in r && 'games' in r && 'stickers' in r
}

/** 读取存档或导入文件时，逐项校验，坏数据回到默认值 */
export function normalize(raw: unknown): AppState {
  const base = initialState()
  const r = obj(raw)
  const s = obj(r.settings)
  const minutes = s.sessionMinutes as number
  base.settings = {
    autoLevel: flag(s.autoLevel, true),
    sessionMinutes: (SESSION_OPTIONS as readonly number[]).includes(minutes) ? minutes : 15,
    voice: flag(s.voice, true),
    sfx: flag(s.sfx, true),
  }
  for (const id of GAME_IDS) {
    const g = obj(obj(r.games)[id])
    const questions = count(g.questions)
    // 旧版的等级是按 4–6 岁排的，和现在对不上，从第 1 级重新开始；做题记录保留
    const level = r.version === 2 ? count(g.level) : 1
    base.games[id] = {
      level: level >= 1 && level <= 4 ? (level as Level) : 1,
      rightStreak: Math.min(count(g.rightStreak), 2),
      wrongStreak: Math.min(count(g.wrongStreak), 1),
      rounds: count(g.rounds),
      questions,
      firstTry: Math.min(count(g.firstTry), questions),
    }
  }
  const stickers = obj(r.stickers)
  for (const { id } of stickerList) if (count(stickers[id])) base.stickers[id] = count(stickers[id])
  const pets = obj(r.pets), fed = obj(pets.fed)
  base.pets.food = count(pets.food)
  for (const id of PET_IDS) if (typeof fed[id] === 'number') base.pets.fed[id] = Math.min(count(fed[id]), FULL)
  base.pets.current = PET_IDS.find((id) => id === pets.current && base.pets.fed[id] !== undefined) ?? null
  const u = obj(r.usage)
  for (const [k, v] of Object.entries(obj(u.days))) if (DAY_KEY.test(k) && count(v)) base.usage.days[k] = count(v)
  base.usage.sessionSeconds = count(u.sessionSeconds)
  base.usage.lastActiveAt = count(u.lastActiveAt)
  base.usage.restUntil = count(u.restUntil)
  return base
}
