import { useEffect } from 'react'
import stickers from '../data/stickers.json'
import { sfx } from '../lib/sfx'
import { say, stopSpeaking } from '../lib/speech'
import type { Reward } from '../lib/store'
import { Bird } from '../ui/Bird'
import { AgainIcon, BookIcon, HomeIcon, PawIcon } from '../ui/icons'
import { C } from '../ui/palette'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import { repeatLine, stickerLine } from '../voice/lines'

const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  animationDelay: `${(i % 9) * 0.12}s`,
  background: [C.red, C.blue, '#fff', C.green, C.orange][i % 5],
  borderRadius: i % 3 ? '3px' : '50%',
}))

interface Props { reward: Reward; onPet: () => void; onAgain: () => void; onHome: () => void; onStickers: () => void }

export function RewardScreen({ reward: { sticker: stickerId, isNew, food }, onAgain, onHome, onStickers, onPet }: Props) {
  const sticker = stickers.find((s) => s.id === stickerId)!
  useEffect(() => {
    sfx.win()
    const timer = setTimeout(() => void say(isNew ? stickerLine(sticker.name) : repeatLine(sticker.name, food)), 700)
    return () => { clearTimeout(timer); stopSpeaking() }
  }, [sticker, isNew, food])
  return (
    <main className="screen reward">
      <div className="reward-rays" aria-hidden="true" />
      <div className="confetti" aria-hidden="true">{CONFETTI.map((style, i) => <i key={i} style={style} />)}</div>
      <div className="reward-sticker"><Picture emoji={sticker.emoji} /></div>
      <p className="reward-name">{sticker.name}</p>
      <div className="reward-food" aria-label={`得到 ${food} 个果子`}>{Array.from({ length: food }, (_, i) => <span key={i} style={{ animationDelay: `${0.9 + i * 0.18}s` }}><Picture emoji={['🍎', '🍓', '🍌', '🍇', '🍉'][i % 5]} /></span>)}</div>
      <div className="reward-buttons">
        <Tap label="再玩一次" className="big-round is-go" onTap={onAgain}><AgainIcon /></Tap>
        <Tap label="喂宠物" className="big-round is-pet" onTap={onPet}><PawIcon /></Tap>
        <Tap label="贴纸册" className="big-round" onTap={onStickers}><BookIcon /></Tap>
        <Tap label="回家" className="big-round" onTap={onHome}><HomeIcon /></Tap>
      </div>
      <Bird mood="happy" className="reward-bird" />
    </main>
  )
}
