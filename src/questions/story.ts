import stories from '../data/stories.json'
import { shuffle } from '../lib/random'
import type { PickQuestion } from './pick'

export type Story = (typeof stories)[number]
export type StoryQuestion = { kind: 'read'; key: string; story: Story } | ({ kind: 'pick' } & PickQuestion)

const RIGHT = '答对啦，真棒！'
const AGAIN = '再听听这一段。'
const LIT = '亮起来的就是答案，点一点它。'
export const STORY_DONE = '故事听完啦！我来考考你。'
export const storyTitle = (s: Story) => `我们来听故事，《${s.title}》。`

/** 一关听一个故事：先听完 5 段，再答 4 道题。按顺序换故事 */
export function makeStoryRound(rounds: number): StoryQuestion[] {
  const story = stories[rounds % stories.length]
  return [
    { kind: 'read', key: `${story.id}-read`, story },
    ...story.asks.map((ask, i): StoryQuestion => {
      const page = story.pages[ask.page].text
      return {
        kind: 'pick', key: `${story.id}-${i}`, prompt: ask.text, praise: RIGHT, reveal: `${page}|${LIT}`, answer: ask.answer,
        choices: shuffle([ask.answer, ...ask.others]).map((emoji) => ({ id: emoji, label: emoji, face: { kind: 'picture', emoji }, hint: `${AGAIN}|${page}` })),
      }
    }),
  ]
}

export const storyLines = () => [
  RIGHT, AGAIN, LIT, STORY_DONE, ...stories.flatMap((s) => [storyTitle(s), ...s.pages.map((p) => p.text), ...s.asks.map((a) => a.text)]),
]
