import { useEffect, useRef, useState } from 'react'
import { ageOf } from './games'
import { GameScreen } from './games/GameScreen'
import { unlockAudio } from './lib/audio'
import { say, stopSpeaking } from './lib/speech'
import { restRemaining, sessionIsOver, type Age, type GameId } from './lib/state'
import { endRest, getState, startRest, trackUsage } from './lib/store'
import { AgeScreen } from './screens/AgeScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InstallScreen } from './screens/InstallScreen'
import { ParentScreen } from './screens/ParentScreen'
import { RestScreen } from './screens/RestScreen'
import { RewardScreen } from './screens/RewardScreen'
import { StartScreen } from './screens/StartScreen'
import { StickersScreen } from './screens/StickersScreen'
import { LINES } from './voice/lines'

type Screen =
  | { name: 'start' | 'home' | 'stickers' | 'rest' | 'parent' }
  | { name: 'age'; age: Age }
  | { name: 'install'; back: 'start' | 'parent' }
  | { name: 'game'; id: GameId; run: number }
  | { name: 'reward'; id: GameId; sticker: string }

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
  const current = useRef(screen)
  current.current = screen

  const go = (next: Screen) => setScreen(orRest(next))
  const play = (id: GameId) => go({ name: 'game', id, run: Date.now() })
  const home = () => go({ name: 'home' })
  const openAge = (age: Age) => go({ name: 'age', age })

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
      const playing = name === 'home' || name === 'age' || name === 'game' || name === 'reward' || name === 'stickers'
      if (!playing || document.hidden || Date.now() - lastTouch.current > IDLE_MS) return
      trackUsage(TICK_SECONDS)
      // 不打断正在玩的一关，也让孩子看完新贴纸
      if (name === 'home' || name === 'age' || name === 'stickers') {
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
      return <HomeScreen onAge={openAge} onStickers={() => go({ name: 'stickers' })} onParent={() => setScreen({ name: 'parent' })} />
    case 'age':
      return <AgeScreen age={screen.age} onPlay={play} onHome={home} />
    case 'stickers':
      return <StickersScreen onHome={home} />
    case 'game':
      return (
        <GameScreen
          key={screen.run} id={screen.id} onExit={() => openAge(ageOf(screen.id))}
          onFinish={(sticker) => setScreen({ name: 'reward', id: screen.id, sticker })}
        />
      )
    case 'reward':
      return (
        <RewardScreen
          stickerId={screen.sticker} onAgain={() => play(screen.id)} onHome={() => openAge(ageOf(screen.id))}
          onStickers={() => go({ name: 'stickers' })}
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
