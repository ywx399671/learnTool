import { unlockAudio } from '../lib/audio'
import { say, unlockSpeech } from '../lib/speech'
import { IS_SINGLE_FILE, isInstalled } from '../lib/pwa'
import { Bird } from '../ui/Bird'
import { PlayIcon } from '../ui/icons'
import { Gate } from '../ui/Park'
import { Meadow } from '../ui/Scene'
import { LINES } from '../voice/lines'

export function StartScreen({ onStart, onInstall }: { onStart: () => void; onInstall: () => void }) {
  return (
    <main className="screen start">
      <Meadow flags />
      <h1 className="gate"><Gate /><Bird wave className="gate-bird" /></h1>
      {/* 用原生 click：iPad 只有在真正的点击里才允许开始播放声音 */}
      <button
        type="button"
        className="start-button"
        aria-label="开始"
        onClick={() => {
          unlockAudio()
          unlockSpeech()
          void say(LINES.hello)
          onStart()
        }}
      >
        <PlayIcon />
      </button>
      {!IS_SINGLE_FILE && !isInstalled() && (
        <button type="button" className="install-link" onClick={onInstall}>家长：怎样放到 iPad 主屏幕</button>
      )}
    </main>
  )
}
