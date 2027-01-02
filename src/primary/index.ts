import type { SubjectId } from '../games'
import type { PrimaryGradeId, PrimaryId } from '../lib/state'
import { englishModes } from './english'
import { P1 } from './p1'
import { P2 } from './p2'
import { P3 } from './p3'
import { P4 } from './p4'
import { P5 } from './p5'
import { P6 } from './p6'
import type { PrimaryGame } from './quiz'

export type GradeGames = Record<SubjectId, PrimaryGame[]>

const BASE: Record<PrimaryGradeId, GradeGames> = { p1: P1, p2: P2, p3: P3, p4: P4, p5: P5, p6: P6 }
/** 小学每个年级四科，每科两个游戏；英语再加听、配、拼、读四个 */
export const PRIMARY = Object.fromEntries(Object.entries(BASE).map(([grade, games]) =>
  [grade, { ...games, english: [...games.english, ...englishModes(grade as PrimaryGradeId)] }])) as Record<PrimaryGradeId, GradeGames>

/** 存档里的编号是“年级-科目-第几个”，所以不要调换同一科里游戏的位置 */
export const primaryId = (grade: PrimaryGradeId, subject: SubjectId, i: number) => `${grade}-${subject}-${i + 1}` as PrimaryId
export const primaryGames = Object.entries(PRIMARY).flatMap(([grade, subjects]) =>
  Object.entries(subjects).flatMap(([subject, games]) => games.map((game, i) => ({ id: primaryId(grade as PrimaryGradeId, subject as SubjectId, i), game }))))
