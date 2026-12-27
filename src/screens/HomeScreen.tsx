import type { ReactNode } from 'react'
import { GAMES } from '../games'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { GAME_IDS, type GameId } from '../lib/state'
import { BookIcon } from '../ui/icons'
import { ParentButton } from '../ui/ParentGate'
import { AppleTree, Blocks, Meadow, Radio, Train } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LINES } from '../voice/lines'

const PICTURES: Record<GameId, ReactNode> = {
  count: <AppleTree />, shapes: <Blocks />, listen: <Radio />, pattern: <Train />,
}

interface Props { onPlay: (id: GameId) => void; onStickers: () => void; onParent: () => void }

export function HomeScreen({ onPlay, onStickers, onParent }: Props) {
  return (
    <main className="screen home">
      <Meadow />
      <header className="home-bar">
        <Tap label="贴纸册" className="round-button" onTap={() => { sfx.tap(); void say(LINES.myStickers); onStickers() }}><BookIcon /></Tap>
        <ParentButton onUnlock={onParent} />
      </header>
      <nav className="places">
        {GAME_IDS.map((id) => (
          <Tap key={id} label={GAMES[id].name} className="place" onTap={() => { sfx.tap(); onPlay(id) }}>
            {PICTURES[id]}
            <span className="place-name">{GAMES[id].name}</span>
          </Tap>
        ))}
      </nav>
    </main>
  )
}
