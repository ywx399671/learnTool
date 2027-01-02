import { expect, it } from 'vitest'
import { choosePet, feedPet, foodFor, freshPets, FULL, stageFor, stageProgress, type PetState } from './pets'
import { initialState, normalize } from './state'

const feed = (p: PetState, n: number) => { for (let i = 0; i < n; i++) p = feedPet(p); return p }

it('做完 3 关能孵出来，答得好或贴纸重复会多给', () => {
  expect(stageFor(3 * foodFor(5, false))).toBe(1)
  expect(foodFor(1, false)).toBe(3)
  expect(foodFor(2, true)).toBe(4)
})
it('没领养或没食物时喂不了；养成后不再吃', () => {
  expect(feedPet({ ...freshPets(), food: 3 })).toMatchObject({ food: 3 })
  const p = feed(choosePet({ ...freshPets(), food: FULL + 5 }, 'cat'), FULL + 5)
  expect(p).toMatchObject({ food: 5, fed: { cat: FULL } })
  expect(stageFor(FULL)).toBe(4)
  expect(stageProgress(FULL)).toBe(1)
})
it('养成一只才能领下一颗蛋，养成的还能回去看', () => {
  let p = choosePet({ ...freshPets(), food: FULL }, 'cat')
  expect(choosePet(p, 'dino').current).toBe('cat')
  p = choosePet(feed(p, FULL), 'dino')
  expect(p).toMatchObject({ current: 'dino', fed: { cat: FULL, dino: 0 } })
  expect(choosePet(p, 'cat').current).toBe('cat')
  expect(choosePet(p, 'unicorn').current).toBe('dino')
})
it('存档：宠物原样读回，老存档和坏数据没有宠物', () => {
  const s = { ...initialState(), pets: { current: 'dino' as const, food: 4, fed: { cat: FULL, dino: 0 } } }
  expect(normalize(JSON.parse(JSON.stringify(s)))).toEqual(s)
  const { pets: _, ...old } = initialState()
  expect(normalize(old).pets).toEqual(freshPets())
  expect(normalize({ pets: { current: 'dragon', food: -3, fed: { cat: 'x', dino: 9999 } } }).pets).toEqual({ current: null, food: 0, fed: { dino: FULL } })
})
