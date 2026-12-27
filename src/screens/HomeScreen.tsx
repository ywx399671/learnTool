import { AGES } from '../games'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import type { Age } from '../lib/state'
import { Bird } from '../ui/Bird'
import { BookIcon } from '../ui/icons'
import { ParentButton } from '../ui/ParentGate'
import { Carousel, FerrisWheel, Gate } from '../ui/Park'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LINES } from '../voice/lines'

interface Props { onAge: (age: Age) => void; onStickers: () => void; onParent: () => void }

export function HomeScreen({ onAge, onStickers, onParent }: Props) {
  return (
    <main className="screen home">
      <Meadow flags />
      <header className="home-bar">
        <Tap label="贴纸册" className="round-button is-sun" onTap={() => { sfx.tap(); void say(LINES.myStickers); onStickers() }}><BookIcon /></Tap>
        <ParentButton onUnlock={onParent} />
      </header>
      <nav className="park">
        <h1 className="gate"><Gate /><Bird wave className="gate-bird" /></h1>
        {AGES.map((age) => (
          <Tap key={age} label={`${age}岁`} className={`ride ride-${age}`} onTap={() => { sfx.tap(); void say(age === 5 ? LINES.age5 : LINES.age6); onAge(age) }}>
            {age === 5 ? <Carousel /> : <FerrisWheel />}
            <span className="ride-name">{age} 岁</span>
          </Tap>
        ))}
      </nav>
    </main>
  )
}
