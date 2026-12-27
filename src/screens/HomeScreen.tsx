import { AGES, COURSES } from '../games'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import type { Age } from '../lib/state'
import { BookIcon } from '../ui/icons'
import { ParentButton } from '../ui/ParentGate'
import { Balloon, Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LINES } from '../voice/lines'

interface Props { onAge: (age: Age) => void; onStickers: () => void; onParent: () => void }

export function HomeScreen({ onAge, onStickers, onParent }: Props) {
  return (
    <main className="screen home">
      <Meadow />
      <header className="home-bar">
        <Tap label="贴纸册" className="round-button" onTap={() => { sfx.tap(); void say(LINES.myStickers); onStickers() }}><BookIcon /></Tap>
        <ParentButton onUnlock={onParent} />
      </header>
      <nav className="balloons">
        {AGES.map((age) => (
          <Tap key={age} label={`${age}岁`} className="balloon" onTap={() => { sfx.tap(); void say(age === 5 ? LINES.age5 : LINES.age6); onAge(age) }}>
            <Balloon number={age} />
            <span className="balloon-name">{age} 岁<small>{COURSES[age].map((s) => s.name).join(' · ')}</small></span>
          </Tap>
        ))}
      </nav>
    </main>
  )
}
