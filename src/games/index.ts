import goals from '../data/goals.json'
import { PRIMARY, primaryGames, primaryId } from '../primary'
import type { GameId, PreschoolId, PrimaryGradeId } from '../lib/state'
import { countGame, sumGame } from './CountGame'
import { goneGame } from './GoneGame'
import { listenGame } from './ListenGame'
import { pathGame } from './PathGame'
import { patternGame } from './PatternGame'
import {
  bondGame, colorsGame, compareGame, hanziGame, lettersGame, lineGame, magicGame, matrixGame, oddGame, sentencesGame, sizesGame, spellGame, wordsGame,
} from './PickGame'
import { poem5Game, poem6Game } from './PoemGame'
import { quizGame } from './QuizGame'
import { shapesGame } from './ShapesGame'
import { sudokuGame } from './SudokuGame'
import { storyGame } from './StoryGame'
import type { GameDef } from './types'

// 每个游戏的题型不同，外壳只把题目原样传给对应的题板
const PRESCHOOL: Record<PreschoolId, GameDef<any>> = {
  count: countGame, shapes: shapesGame, pattern: patternGame, odd: oddGame,
  listen: listenGame, poem5: poem5Game, words: wordsGame, colors: colorsGame,
  sum: sumGame, bond: bondGame, sudoku: sudokuGame, matrix: matrixGame,
  hanzi: hanziGame, poem6: poem6Game, letters: lettersGame, sentences: sentencesGame,
  compare: compareGame, gone: goneGame, story: storyGame, sizes: sizesGame,
  line: lineGame, path: pathGame, magic: magicGame, spell: spellGame,
}
export const GAMES = { ...PRESCHOOL, ...Object.fromEntries(primaryGames.map(({ id, game }) => [id, quizGame(id, game)])) } as Record<GameId, GameDef<any>>
/** 家长区里每个游戏的说明 */
export const GOALS = { ...goals, ...Object.fromEntries(primaryGames.map(({ id, game }) => [id, { skill: game.skill, home: game.home }])) } as Record<GameId, { skill: string; home: string }>

export type SubjectId = 'math' | 'logic' | 'chinese' | 'english'
export interface Subject { id: SubjectId; name: string; games: GameId[] }

/** 先分学段，再分年级 */
export type StageId = 'preschool' | 'primary'
export type GradeId = 'middle' | 'senior' | PrimaryGradeId
export interface Grade { id: GradeId; name: string; subjects: Subject[] }
export interface Stage { id: StageId; name: string; note: string; grades: Grade[] }

const PRIMARY_SUBJECTS: [SubjectId, string][] = [['math', '数学'], ['logic', '思维'], ['chinese', '语文'], ['english', '英语']]
const primary = (id: PrimaryGradeId, name: string): Grade => ({
  id, name, subjects: PRIMARY_SUBJECTS.map(([s, label]) => ({ id: s, name: label, games: PRIMARY[id][s].map((_, i) => primaryId(id, s, i)) })),
})

export const STAGES: Stage[] = [
  {
    id: 'preschool', name: '学前教育', note: '中班 · 大班', grades: [
      {
        id: 'middle', name: '中班', subjects: [
          { id: 'math', name: '数学', games: ['count', 'compare', 'shapes'] },
          { id: 'logic', name: '逻辑', games: ['pattern', 'odd', 'gone'] },
          { id: 'chinese', name: '语文诗词', games: ['listen', 'story', 'poem5'] },
          { id: 'english', name: '英语', games: ['words', 'colors', 'sizes'] },
        ],
      },
      {
        id: 'senior', name: '大班', subjects: [
          { id: 'math', name: '数学', games: ['sum', 'bond', 'line'] },
          { id: 'logic', name: '逻辑', games: ['sudoku', 'matrix', 'path'] },
          { id: 'chinese', name: '语文诗词', games: ['hanzi', 'magic', 'poem6'] },
          { id: 'english', name: '英语', games: ['letters', 'spell', 'sentences'] },
        ],
      },
    ],
  },
  {
    id: 'primary', name: '小学', note: '一到六年级', grades: [
      primary('p1', '一年级'),
      primary('p2', '二年级'),
      primary('p3', '三年级'),
      primary('p4', '四年级'),
      primary('p5', '五年级'),
      primary('p6', '六年级'),
    ],
  },
]

export const GRADES = STAGES.flatMap((s) => s.grades)
export const stageOf = (grade: GradeId) => STAGES.find((s) => s.grades.some((g) => g.id === grade))!
export const gradeOf = (id: GameId): GradeId => GRADES.find((g) => g.subjects.some((s) => s.games.includes(id)))!.id
export const subjectOf = (id: GameId): SubjectId => GRADES.flatMap((g) => g.subjects).find((s) => s.games.includes(id))!.id
