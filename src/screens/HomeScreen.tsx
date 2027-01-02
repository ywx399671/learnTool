import { STAGES, type StageId } from '../games'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { useAppState } from '../lib/store'
import { Bird } from '../ui/Bird'
import { BookIcon, PawIcon } from '../ui/icons'
import { ParentButton } from '../ui/ParentGate'
import { Carousel, FerrisWheel, Gate } from '../ui/Park'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LATER_LINES, LINES } from '../voice/lines'

interface Props { onStage: (id: StageId) => void; onStickers: () => void; onPet: () => void; onParent: () => void }

export function HomeScreen({ onStage, onStickers, onPet, onParent }: Props) {
  const { food } = useAppState().pets
  return (
    <main className="screen home">
      <Meadow flags />
      <header className="home-bar">
        <Tap label="贴纸册" className="round-button is-sun" onTap={() => { sfx.tap(); void say(LINES.myStickers); onStickers() }}><BookIcon /></Tap>
        <Tap label="我的宠物" className="round-button is-pet" onTap={() => { sfx.tap(); onPet() }}><PawIcon />{food > 0 && <span className="pet-dot">{food > 99 ? '99+' : food}</span>}</Tap>
        <ParentButton onUnlock={onParent} />
      </header>
      <nav className="park">
        <h1 className="gate"><Gate /><Bird wave className="gate-bird" /></h1>
        {STAGES.map((stage) => (
          <Tap key={stage.id} label={stage.name} className={`ride ride-${stage.id}`} onTap={() => { sfx.tap(); void say(LATER_LINES[stage.id]); onStage(stage.id) }}>
            {stage.id === 'preschool' ? <Carousel /> : <FerrisWheel />}
            <span className="ride-name">{stage.name}<small>{stage.note}</small></span>
          </Tap>
        ))}
      </nav>
    </main>
  )
}
