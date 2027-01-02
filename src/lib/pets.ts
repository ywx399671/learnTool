/** 宠物只会长大，不会饿、不会生病，也不会离开 */
export const PET_IDS = ['cat', 'dino', 'unicorn'] as const
export type PetId = (typeof PET_IDS)[number]
export interface PetState {
  current: PetId | null
  /** 还没喂出去的食物 */
  food: number
  /** 每只吃过多少；有记录就是领养过 */
  fed: Partial<Record<PetId, number>>
}
export const PET_NAMES: Record<PetId, string> = { cat: '小猫', dino: '小恐龙', unicorn: '小独角兽' }

/** 吃到这么多就进入下一阶段：蛋 → 宝宝 → 小朋友 → 大朋友 → 明星 */
export const STAGE_AT = [0, 6, 24, 56, 100] as const
export const STAGE_NAMES = ['蛋', '宝宝', '小朋友', '大朋友', '明星'] as const
export type PetStage = 0 | 1 | 2 | 3 | 4
export const FULL = STAGE_AT[4]

export const stageFor = (fed: number) => STAGE_AT.filter((n) => fed >= n).length - 1 as PetStage
/** 这一阶段走了多少，0 到 1 */
export function stageProgress(fed: number): number {
  const stage = stageFor(fed)
  return stage === 4 ? 1 : (fed - STAGE_AT[stage]) / (STAGE_AT[stage + 1] - STAGE_AT[stage])
}

export const freshPets = (): PetState => ({ current: null, food: 0, fed: {} })

/** 一关得 2 份；最多错一题再加 1 份；重复的贴纸换 2 份 */
export const foodFor = (misses: number, repeated: boolean) => 2 + (misses <= 1 ? 1 : 0) + (repeated ? 2 : 0)

/** 手上这只养成以后才能领下一颗蛋；已经领养的随时可以看 */
export const allGrown = (p: PetState) => PET_IDS.every((id) => (p.fed[id] ?? 0) >= FULL)
export const canChoose = (p: PetState, id: PetId) => p.fed[id] !== undefined || Object.values(p.fed).every((n) => n >= FULL)
export const choosePet = (p: PetState, id: PetId): PetState =>
  canChoose(p, id) ? { ...p, current: id, fed: { ...p.fed, [id]: p.fed[id] ?? 0 } } : p
export function feedPet(p: PetState): PetState {
  if (!p.current || p.food < 1) return p
  const fed = p.fed[p.current] ?? 0
  return fed >= FULL ? p : { ...p, food: p.food - 1, fed: { ...p.fed, [p.current]: fed + 1 } }
}
