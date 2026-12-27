import type { Age, GameId } from '../lib/state'
import { countGame, sumGame } from './CountGame'
import { listenGame } from './ListenGame'
import { patternGame } from './PatternGame'
import { bondGame, colorsGame, hanziGame, lettersGame, matrixGame, oddGame, sentencesGame, wordsGame } from './PickGame'
import { poem5Game, poem6Game } from './PoemGame'
import { shapesGame } from './ShapesGame'
import { sudokuGame } from './SudokuGame'
import type { GameDef } from './types'

// 每个游戏的题型不同，外壳只把题目原样传给对应的题板
export const GAMES: Record<GameId, GameDef<any>> = {
  count: countGame, shapes: shapesGame, pattern: patternGame, odd: oddGame,
  listen: listenGame, poem5: poem5Game, words: wordsGame, colors: colorsGame,
  sum: sumGame, bond: bondGame, sudoku: sudokuGame, matrix: matrixGame,
  hanzi: hanziGame, poem6: poem6Game, letters: lettersGame, sentences: sentencesGame,
}

export type SubjectId = 'math' | 'logic' | 'chinese' | 'english'
export interface Subject { id: SubjectId; name: string; games: [GameId, GameId] }

/** 两个年龄的内容完全分开，都按数学、逻辑、语文、英语四科排 */
export const COURSES: Record<Age, Subject[]> = {
  5: [
    { id: 'math', name: '数学', games: ['count', 'shapes'] },
    { id: 'logic', name: '逻辑', games: ['pattern', 'odd'] },
    { id: 'chinese', name: '语文诗词', games: ['listen', 'poem5'] },
    { id: 'english', name: '英语', games: ['words', 'colors'] },
  ],
  6: [
    { id: 'math', name: '数学', games: ['sum', 'bond'] },
    { id: 'logic', name: '逻辑', games: ['sudoku', 'matrix'] },
    { id: 'chinese', name: '语文诗词', games: ['hanzi', 'poem6'] },
    { id: 'english', name: '英语', games: ['letters', 'sentences'] },
  ],
}

export const AGES: Age[] = [5, 6]
export const subjectOf = (id: GameId): SubjectId => [...COURSES[5], ...COURSES[6]].find((s) => s.games.includes(id))!.id
export const ageOf = (id: GameId): Age => (COURSES[5].some((s) => s.games.includes(id)) ? 5 : 6)
