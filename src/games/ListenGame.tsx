import { listenHint, listenPraise, listenPrompt, listenReveal, makeListen, type ListenQuestion } from '../questions/listen'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'
import { useChoice } from './useChoice'

function ListenBoard({ q, phase, onRight, onWrong }: BoardProps<ListenQuestion>) {
  const choice = useChoice(phase, q.answer, onRight, (w) => void onWrong(listenHint(q, w)))
  return (
    <div className={`pictures pictures-${q.choices.length}`}>
      {q.choices.map((w) => (
        <Tap key={w.word} label={w.word} {...choice(w)} className={`tile tile-picture ${choice(w).className}`}>
          <Picture emoji={w.emoji} />
          {q.showText && <span className="tile-word">{w.word}</span>}
        </Tap>
      ))}
    </div>
  )
}

export const listenGame: GameDef<ListenQuestion> = {
  id: 'listen',
  name: '听音找图',
  backdrop: 'quiet',
  generate: makeListen,
  key: (q) => q.answer.word,
  prompt: listenPrompt,
  praise: listenPraise,
  reveal: listenReveal,
  Board: ListenBoard,
}
