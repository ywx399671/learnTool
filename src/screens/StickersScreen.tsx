import stickers from '../data/stickers.json'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { useAppState } from '../lib/store'
import { HomeIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Meadow } from '../ui/Scene'
import { Tap } from '../ui/Tap'
import { LINES, stickerName } from '../voice/lines'

export function StickersScreen({ onHome }: { onHome: () => void }) {
  const owned = useAppState().stickers
  const total = stickers.filter((s) => owned[s.id]).length
  return (
    <main className="screen stickers">
      <Meadow low />
      <header className="game-bar">
        <Tap label="回家" className="round-button" onTap={() => { sfx.tap(); onHome() }}><HomeIcon /></Tap>
        <h1>我的贴纸</h1>
        <span className="sticker-total">{total} / {stickers.length}</span>
      </header>
      <div className="sticker-page">
        {stickers.map((s) => {
          const n = owned[s.id] ?? 0
          return (
            <Tap
              key={s.id}
              label={n ? s.name : '还没有得到的贴纸'}
              className={`sticker ${n ? 'is-owned' : ''}`}
              onTap={() => { sfx.tap(); void say(n ? stickerName(s.name) : LINES.moreStickers) }}
            >
              <Picture emoji={s.emoji} />
              {n > 1 && <span className="sticker-count">×{n}</span>}
            </Tap>
          )
        })}
      </div>
    </main>
  )
}
