import type { GameId } from '../lib/state'
import { countGame } from './CountGame'
import { listenGame } from './ListenGame'
import { patternGame } from './PatternGame'
import { shapesGame } from './ShapesGame'
import type { GameDef } from './types'

// 每个游戏的题型不同，外壳只把题目原样传给对应的题板
export const GAMES: Record<GameId, GameDef<any>> = {
  count: countGame,
  shapes: shapesGame,
  listen: listenGame,
  pattern: patternGame,
}
