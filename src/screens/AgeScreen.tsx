import { COURSES, GAMES } from '../games'
import { sfx } from '../lib/sfx'
import type { Age, GameId } from '../lib/state'
import { Bird } from '../ui/Bird'
import { HomeIcon } from '../ui/icons'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { StallRoof, Toy } from '../ui/Toys'

/** 四科是四个小摊，每摊摆两个玩具，点玩具开始玩 */
export function AgeScreen({ age, onPlay, onHome }: { age: Age; onPlay: (id: GameId) => void; onHome: () => void }) {
  return (
    <main className="screen age">
      <Meadow low />
      <header className="age-bar">
        <Tap label="回首页" className="round-button" onTap={() => { sfx.tap(); onHome() }}><HomeIcon /></Tap>
        <h1><Bird mood="happy" />{age} 岁</h1>
        <span className="age-bar-end" />
      </header>
      <div className="stalls">
        {COURSES[age].map((subject) => (
          <section key={subject.id} className={`stall tone-${subject.id}`}>
            <StallRoof />
            <h2>{subject.name}</h2>
            <div className="shelves">
              {subject.games.map((id) => (
                <Tap key={id} label={GAMES[id].name} className="shelf" onTap={() => { sfx.tap(); onPlay(id) }}>
                  <Toy id={id} />
                  <span className="shelf-name">{GAMES[id].name}</span>
                </Tap>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
