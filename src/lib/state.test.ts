import { describe, expect, it } from 'vitest'
import stickers from '../data/stickers.json'
import {
  addUsage, applyAnswer, chooseSticker, initialState, looksLikeBackup, normalize, REST_MS, restRemaining, sessionIsOver,
  type GameProgress,
} from './state'

const play = (p: GameProgress, answers: boolean[], auto = true) => answers.reduce((s, a) => applyAnswer(s, a, auto), p)
const fresh = () => initialState().games.count

describe('难度', () => {
  it('连对 3 题升级，连错 2 题降级', () => {
    expect(play(fresh(), [true, true]).level).toBe(1)
    const up = play(fresh(), [true, true, true])
    expect(up.level).toBe(2)
    expect(play(up, [false, false]).level).toBe(1)
  })
  it('中间答错会重新计数', () => expect(play(fresh(), [true, true, false, true, true]).level).toBe(1))
  it('不会超出 1–4 级', () => {
    expect(play(fresh(), Array(30).fill(true)).level).toBe(4)
    expect(play(fresh(), Array(30).fill(false)).level).toBe(1)
  })
  it('关掉自动调整后难度不变，但仍记录成绩', () => {
    const p = play(fresh(), Array(6).fill(true), false)
    expect(p).toMatchObject({ level: 1, questions: 6, firstTry: 6 })
  })
})

it('集齐之前贴纸不重复', () => {
  const owned: Record<string, number> = {}
  for (let i = 0; i < stickers.length; i++) {
    const id = chooseSticker(owned)
    expect(owned[id]).toBeUndefined()
    owned[id] = 1
  }
  expect(owned[chooseSticker(owned)]).toBe(1)
})

describe('时长', () => {
  const t0 = new Date(2026, 0, 5, 10, 0, 0)
  const at = (ms: number) => new Date(t0.getTime() + ms)
  it('玩满时长后要休息，离开足够久则重新计时', () => {
    let s = addUsage(initialState(), 14 * 60, t0)
    expect(sessionIsOver(s, t0.getTime())).toBe(false)
    s = addUsage(s, 60, at(60_000))
    expect(sessionIsOver(s, at(60_000).getTime())).toBe(true)
    expect(sessionIsOver(s, at(60_000 + REST_MS).getTime())).toBe(false)
    s = addUsage(s, 5, at(60_000 + REST_MS))
    expect(s.usage.sessionSeconds).toBe(5)
    expect(s.usage.days['2026-01-05']).toBe(15 * 60 + 5)
  })
  it('设为不提醒时一直可玩', () => {
    const s = addUsage(initialState(), 9999, t0)
    s.settings.sessionMinutes = 0
    expect(sessionIsOver(s, t0.getTime())).toBe(false)
  })
  it('系统时间被调回去时不会锁住', () => {
    const s = initialState()
    s.usage.restUntil = 10 * REST_MS
    expect(restRemaining(s, 0)).toBe(0)
    expect(restRemaining(s, 9.5 * REST_MS)).toBe(REST_MS / 2)
  })
})

describe('存档', () => {
  it('正常存档原样读回', () => {
    const s = initialState()
    s.stickers.rocket = 2
    s.games.listen = { ...s.games.listen, level: 3, questions: 9, firstTry: 7 }
    expect(normalize(JSON.parse(JSON.stringify(s)))).toEqual(s)
  })
  it('坏数据回到默认值', () => {
    for (const bad of [null, undefined, 3, 'x', [], {}]) expect(normalize(bad)).toEqual(initialState())
    const s = normalize({ settings: { sessionMinutes: -1 }, games: { count: { level: 99, questions: 2, firstTry: 50 } }, stickers: { rocket: 'a', hack: 1 } })
    expect(s.settings.sessionMinutes).toBe(15)
    expect(s.games.count).toMatchObject({ level: 1, questions: 2, firstTry: 2 })
    expect(s.stickers).toEqual({})
  })
  it('能认出不是备份的文件', () => {
    expect(looksLikeBackup(initialState())).toBe(true)
    expect(looksLikeBackup({ version: 1 })).toBe(false)
    expect(looksLikeBackup([])).toBe(false)
  })
})

it('旧版存档（4–6 岁）：贴纸和做题记录保留，等级从头开始', () => {
  const old = {
    version: 1, settings: { ageBand: '5-6', autoLevel: false, sessionMinutes: 20, voice: true, sfx: false },
    games: { count: { level: 4, questions: 20, firstTry: 18, rounds: 4 } }, stickers: { rocket: 2 }, usage: { days: { '2026-12-26': 600 } },
  }
  expect(looksLikeBackup(old)).toBe(true)
  const s = normalize(old)
  expect(s.version).toBe(2)
  expect(s.games.count).toMatchObject({ level: 1, questions: 20, firstTry: 18, rounds: 4 })
  expect(s.games.poem6).toMatchObject({ level: 1, questions: 0 })
  expect(s.stickers).toEqual({ rocket: 2 })
  expect(s.settings).toEqual({ autoLevel: false, sessionMinutes: 20, voice: true, sfx: false })
  expect(s.usage.days).toEqual({ '2026-12-26': 600 })
})
