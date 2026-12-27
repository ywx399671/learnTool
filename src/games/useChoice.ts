import { useState } from 'react'
import { sfx } from '../lib/sfx'
import type { Phase } from './types'

/** 选择题共用：记住点错的选项，演示时只有正确答案可点 */
export function useChoice<T>(
  phase: Phase,
  answer: T,
  onRight: () => void,
  onWrong: (picked: T) => void,
) {
  const [tried, setTried] = useState<T[]>([])
  return (choice: T) => {
    const right = choice === answer
    const miss = tried.includes(choice)
    return {
      disabled: phase === 'done' || miss || (phase === 'reveal' && !right),
      className: [
        miss ? 'is-miss' : '',
        right && phase === 'reveal' ? 'is-glow' : '',
        right && phase === 'done' ? 'is-right' : '',
        !right && phase !== 'ask' ? 'is-dim' : '',
      ].join(' '),
      onTap: () => {
        sfx.tap()
        if (right) return onRight()
        setTried([...tried, choice])
        onWrong(choice)
      },
    }
  }
}
