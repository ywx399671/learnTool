import { useEffect, useState } from 'react'
import { sfx } from '../lib/sfx'
import { say } from '../lib/speech'
import { makeStoryRound, STORY_DONE, storyTitle, type StoryQuestion } from '../questions/story'
import { PlayIcon } from '../ui/icons'
import { Picture } from '../ui/Picture'
import { Tap } from '../ui/Tap'
import { PickBoard } from './PickGame'
import type { BoardProps, GameDef } from './types'

type Read = Extract<StoryQuestion, { kind: 'read' }>

/** 一页一页地讲，讲完可以点下面的小图再听一遍 */
function ReadStory({ q, phase, onRight, replay }: Omit<BoardProps<StoryQuestion>, 'q'> & { q: Read }) {
  const { story } = q
  const [page, setPage] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    let active = true
    const start = setTimeout(async () => {
      setPage(0)
      if (!(await say(storyTitle(story))) || !active) return
      for (let i = 0; i < story.pages.length; i++) {
        setPage(i)
        if (!(await say(story.pages[i].text)) || !active) return
        await new Promise((r) => setTimeout(r, 500))
        if (!active) return
      }
      setFinished(true)
    }, replay ? 0 : 400)
    return () => { active = false; clearTimeout(start) }
  }, [story, replay])

  const now = story.pages[page]
  return (
    <div className="story">
      <div className="story-page">
        <h2>{story.title}</h2>
        <div key={page} className="story-pics" aria-hidden="true">{now.pics.map((e) => <Picture key={e} emoji={e} />)}</div>
        <p>{now.text}</p>
      </div>
      <div className="story-bar">
        {story.pages.map((p, i) => (
          <Tap key={p.text} label={`第 ${i + 1} 页`} className={`story-thumb ${i === page ? 'is-lit' : ''}`} disabled={!finished || phase === 'done'}
            onTap={() => { sfx.tap(); setPage(i); void say(p.text) }}>
            <Picture emoji={p.pics[0]} />
          </Tap>
        ))}
        <Tap label="听完了，答问题" className={`big-round is-go ${finished ? 'is-ready' : 'is-waiting-for-poem'}`} disabled={!finished || phase === 'done'} onTap={() => { sfx.tap(); onRight() }}>
          <PlayIcon />
        </Tap>
      </div>
    </div>
  )
}

const StoryBoard = (props: BoardProps<StoryQuestion>) =>
  props.q.kind === 'read' ? <ReadStory {...props} q={props.q} /> : <PickBoard {...props} q={props.q} />

export const storyGame: GameDef<StoryQuestion> = {
  id: 'story',
  name: '听故事',
  backdrop: 'meadow',
  generate: () => makeStoryRound(0)[0],
  makeRound: makeStoryRound,
  key: (q) => q.key,
  prompt: (q) => (q.kind === 'read' ? storyTitle(q.story) : q.prompt),
  praise: (q) => (q.kind === 'read' ? STORY_DONE : q.praise),
  reveal: (q) => (q.kind === 'read' ? null : q.reveal),
  readsItself: (q) => q.kind === 'read',
  isPractice: (q) => q.kind === 'read',
  Board: StoryBoard,
}
