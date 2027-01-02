import { useEffect, useRef, useState } from 'react'
import { gradeOf, STAGES, stageOf, type GradeId, type StageId } from './games'
import { GameScreen } from './games/GameScreen'
import { unlockAudio } from './lib/audio'
import { say, stopSpeaking } from './lib/speech'
import { restRemaining, sessionIsOver, type GameId } from './lib/state'
import { endRest, getState, startRest, trackUsage, type Reward } from './lib/store'
import { GradeScreen } from './screens/GradeScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InstallScreen } from './screens/InstallScreen'
import { PetScreen } from './screens/PetScreen'
import { ParentScreen } from './screens/ParentScreen'
import { RestScreen } from './screens/RestScreen'
import { RewardScreen } from './screens/RewardScreen'
import { StartScreen } from './screens/StartScreen'
import { StickersScreen } from './screens/StickersScreen'
import { LINES } from './voice/lines'

type Screen =
  | { name: 'start' | 'home' | 'stickers' | 'pet' | 'rest' | 'parent' }
  | { name: 'grade'; grade: GradeId }
  | { name: 'install'; back: 'start' | 'parent' }
  | { name: 'game'; id: GameId; run: number }
  | { name: 'reward'; id: GameId; reward: Reward }

const TICK_SECONDS = 5
const IDLE_MS = 60_000

/** 到了该休息的时候，去任何孩子页面都改为休息页 */
function orRest(next: Screen): Screen {
  const now = Date.now()
  if (restRemaining(getState(), now)) return { name: 'rest' }
  if (sessionIsOver(getState(), now)) {
    startRest()
    return { name: 'rest' }
  }
  return next
}

export function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'start' })
  const lastTouch = useRef(Date.now())
  // 每个学段记住上次看的年级，回来时不用重选
  const lastGrade = useRef(Object.fromEntries(STAGES.map((s) => [s.id, s.grades[0].id])) as Record<StageId, GradeId>)
  const current = useRef(screen)
  current.current = screen

  const go = (next: Screen) => setScreen(orRest(next))
  const play = (id: GameId) => go({ name: 'game', id, run: Date.now() })
  const home = () => go({ name: 'home' })
  const openGrade = (grade: GradeId) => {
    lastGrade.current[stageOf(grade).id] = grade
    go({ name: 'grade', grade })
  }
  const openStage = (id: StageId) => openGrade(lastGrade.current[id])

  useEffect(() => {
    const touched = () => { lastTouch.current = Date.now() }
    const wake = () => unlockAudio()
    const visibility = () => { if (document.hidden) stopSpeaking() }
    document.addEventListener('pointerdown', touched)
    // 切到后台再回来，iPad 会暂停音频，下一次点击时恢复
    document.addEventListener('touchend', wake)
    document.addEventListener('click', wake)
    document.addEventListener('visibilitychange', visibility)
    const timer = setInterval(() => {
      const { name } = current.current
      const playing = name === 'home' || name === 'grade' || name === 'game' || name === 'reward' || name === 'stickers' || name === 'pet'
      if (!playing || document.hidden || Date.now() - lastTouch.current > IDLE_MS) return
      trackUsage(TICK_SECONDS)
      // 不打断正在玩的一关，也让孩子看完新贴纸
      if (name === 'home' || name === 'grade' || name === 'stickers' || name === 'pet') {
        const next = orRest(current.current)
        if (next !== current.current) setScreen(next)
      }
    }, TICK_SECONDS * 1000)
    return () => {
      clearInterval(timer)
      document.removeEventListener('pointerdown', touched)
      document.removeEventListener('touchend', wake)
      document.removeEventListener('click', wake)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  switch (screen.name) {
    case 'start':
      return <StartScreen onStart={home} onInstall={() => setScreen({ name: 'install', back: 'start' })} />
    case 'home':
      return <HomeScreen onStage={openStage} onStickers={() => go({ name: 'stickers' })} onPet={() => go({ name: 'pet' })} onParent={() => setScreen({ name: 'parent' })} />
    case 'grade':
      return <GradeScreen grade={screen.grade} onGrade={openGrade} onPlay={play} onHome={home} />
    case 'pet':
      return <PetScreen onHome={home} />
    case 'stickers':
      return <StickersScreen onHome={home} />
    case 'game':
      return (
        <GameScreen
          key={screen.run} id={screen.id} onExit={() => openGrade(gradeOf(screen.id))}
          onFinish={(reward) => setScreen({ name: 'reward', id: screen.id, reward })}
        />
      )
    case 'reward':
      return (
        <RewardScreen
          reward={screen.reward} onAgain={() => play(screen.id)} onHome={() => openGrade(gradeOf(screen.id))}
          onStickers={() => go({ name: 'stickers' })} onPet={() => go({ name: 'pet' })}
        />
      )
    case 'rest':
      return (
        <RestScreen
          onDone={() => { endRest(); void say(LINES.rested); home() }}
          onParent={() => setScreen({ name: 'parent' })}
        />
      )
    case 'parent':
      return <ParentScreen onBack={home} onInstall={() => setScreen({ name: 'install', back: 'parent' })} />
    case 'install':
      return <InstallScreen onBack={() => setScreen({ name: screen.back })} />
  }
}
