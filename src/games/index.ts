import type { Age, GameId } from '../lib/state'
import { countGame, sumGame } from './CountGame'
import { goneGame } from './GoneGame'
import { listenGame } from './ListenGame'
import { pathGame } from './PathGame'
import { patternGame } from './PatternGame'
import {
  bondGame, colorsGame, compareGame, hanziGame, lettersGame, lineGame, magicGame, matrixGame, oddGame, sentencesGame, sizesGame, spellGame, wordsGame,
} from './PickGame'
import { poem5Game, poem6Game } from './PoemGame'
import { shapesGame } from './ShapesGame'
import { sudokuGame } from './SudokuGame'
import { storyGame } from './StoryGame'
import type { GameDef } from './types'

// 每个游戏的题型不同，外壳只把题目原样传给对应的题板
export const GAMES: Record<GameId, GameDef<any>> = {
  count: countGame, shapes: shapesGame, pattern: patternGame, odd: oddGame,
  listen: listenGame, poem5: poem5Game, words: wordsGame, colors: colorsGame,
  sum: sumGame, bond: bondGame, sudoku: sudokuGame, matrix: matrixGame,
  hanzi: hanziGame, poem6: poem6Game, letters: lettersGame, sentences: sentencesGame,
  compare: compareGame, gone: goneGame, story: storyGame, sizes: sizesGame,
  line: lineGame, path: pathGame, magic: magicGame, spell: spellGame,
}

export type SubjectId = 'math' | 'logic' | 'chinese' | 'english'
export interface Subject { id: SubjectId; name: string; games: GameId[] }

/** 两个年龄的内容完全分开，都按数学、逻辑、语文、英语四科排 */
export const COURSES: Record<Age, Subject[]> = {
  5: [
    { id: 'math', name: '数学', games: ['count', 'compare', 'shapes'] },
    { id: 'logic', name: '逻辑', games: ['pattern', 'odd', 'gone'] },
    { id: 'chinese', name: '语文诗词', games: ['listen', 'story', 'poem5'] },
    { id: 'english', name: '英语', games: ['words', 'colors', 'sizes'] },
  ],
  6: [
    { id: 'math', name: '数学', games: ['sum', 'bond', 'line'] },
    { id: 'logic', name: '逻辑', games: ['sudoku', 'matrix', 'path'] },
    { id: 'chinese', name: '语文诗词', games: ['hanzi', 'magic', 'poem6'] },
    { id: 'english', name: '英语', games: ['letters', 'spell', 'sentences'] },
  ],
}

export const AGES: Age[] = [5, 6]
export const subjectOf = (id: GameId): SubjectId => [...COURSES[5], ...COURSES[6]].find((s) => s.games.includes(id))!.id
export const ageOf = (id: GameId): Age => (COURSES[5].some((s) => s.games.includes(id)) ? 5 : 6)
