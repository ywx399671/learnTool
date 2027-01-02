import { GAMES, stageOf, type GradeId } from '../games'
import { sfx } from '../lib/sfx'
import type { GameId } from '../lib/state'
import { Bird } from '../ui/Bird'
import { HomeIcon } from '../ui/icons'
import { PlaceLand, PlaceSky } from '../ui/Places'
import { Tap } from '../ui/Tap'
import { StallRoof, Toy } from '../ui/Toys'
import { Wall } from '../ui/Walls'

interface Props { grade: GradeId; onGrade: (id: GradeId) => void; onPlay: (id: GameId) => void; onHome: () => void }

/** 顶上的牌子换年级；四科是四个小摊，点玩具开始玩 */
export function GradeScreen({ grade, onGrade, onPlay, onHome }: Props) {
  const stage = stageOf(grade)
  const { name, subjects } = stage.grades.find((g) => g.id === grade)!
  return (
    <main className={`screen grade stage-${stage.id} at-${grade}`}>
      <PlaceSky grade={grade} />
      <h1 className="sr-only">{stage.name} {name}</h1>
      <header className="grade-bar">
        <Tap label="回首页" className="round-button" onTap={() => { sfx.tap(); onHome() }}><HomeIcon /></Tap>
        <nav className="grade-tabs" aria-label="选年级">
          {stage.grades.map((g) => (
            <Tap key={g.id} label={g.name} current={g.id === grade} className="grade-tab" onTap={() => { sfx.tap(); onGrade(g.id) }}>{g.name}</Tap>
          ))}
        </nav>
        <span className="grade-bar-end"><Bird mood="happy" /></span>
      </header>
      <div className="stalls">
        <PlaceLand grade={grade} />
        {subjects.map((subject) => (
          <section key={subject.id} className={`stall tone-${subject.id} has-${subject.games.length}`}>
            <Wall subject={subject.id} grade={grade} />
            <StallRoof />
            <h2>{subject.name}</h2>
            <div className={`shelves ${subject.games.length > 3 ? 'is-full' : ''}`}>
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
