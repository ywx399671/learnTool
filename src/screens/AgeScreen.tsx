import type { ReactNode } from 'react'
import { COURSES, GAMES } from '../games'
import { sfx } from '../lib/sfx'
import type { Age, GameId } from '../lib/state'
import { HomeIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { AppleTree, Blocks, Meadow, Radio, Train } from '../ui/Scene'
import { Shape } from '../ui/Shape'
import { Tap } from '../ui/Tap'

const Row = ({ list, className = '' }: { list: string[]; className?: string }) => (
  <span className={`art-row ${className}`}>{list.map((e, i) => <Picture key={i} emoji={e} />)}</span>
)

const ART: Record<GameId, ReactNode> = {
  count: <AppleTree />,
  shapes: <Blocks />,
  pattern: <Train />,
  odd: <Row className="is-grid" list={['🐱', '🐶', '🍎', '🐰']} />,
  listen: <Radio />,
  poem5: <Picture emoji="goose" />,
  words: <span className="art-stack"><Picture emoji="🐱" /><b>cat</b></span>,
  colors: <span className="art-stack"><Picture emoji="🌈" /><b>1 2 3</b></span>,
  sum: <span className="art-stack"><Row list={['🍓', '🍓', '🍓']} /><b>3 + 2</b></span>,
  bond: (
    <span className="art-frame">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 6 ? 'is-on' : ''} />)}</span>
  ),
  sudoku: <Row className="is-sudoku" list={['🍎', '🐱', '⭐', '⭐', '🍎', '🐱', '🐱', '⭐', '🍎']} />,
  matrix: (
    <span className="art-matrix">
      <Shape id="circle" fill="#E5432F" /><Shape id="star" fill="#E5432F" /><Shape id="circle" fill="#2B78D4" /><b>?</b>
    </span>
  ),
  hanzi: <span className="art-hanzi">山</span>,
  poem6: <Picture emoji="tower" />,
  letters: <span className="art-letters"><b>A</b><b>B</b><b>C</b></span>,
  sentences: <span className="art-stack"><Picture emoji="🐶" /><b>Hello!</b></span>,
}

export function AgeScreen({ age, onPlay, onHome }: { age: Age; onPlay: (id: GameId) => void; onHome: () => void }) {
  return (
    <main className="screen age">
      <Meadow />
      <header className="age-bar">
        <Tap label="回首页" className="round-button" onTap={() => { sfx.tap(); onHome() }}><HomeIcon /></Tap>
        <h1>{age} 岁</h1>
        <span className="age-bar-end" />
      </header>
      <div className="subjects">
        {COURSES[age].map((subject) => (
          <section key={subject.id} className={`subject subject-${subject.id}`}>
            <h2>{subject.name}</h2>
            {subject.games.map((id) => (
              <Tap key={id} label={GAMES[id].name} className="card" onTap={() => { sfx.tap(); onPlay(id) }}>
                <span className="card-art">{ART[id]}</span>
                <span className="card-name">{GAMES[id].name}</span>
              </Tap>
            ))}
          </section>
        ))}
      </div>
    </main>
  )
}
