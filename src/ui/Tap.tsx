import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

const PALM_SIZE = 100
const SLOP = 24
let lastPointerAt = -Infinity

export const isPalm = (e: PointerEvent) => e.pointerType === 'touch' && Math.max(e.width, e.height) > PALM_SIZE

interface Props {
  label: string
  onTap: () => void
  className?: string
  style?: CSSProperties
  disabled?: boolean
  /** 一组牌子里，现在选中的是不是这一个 */
  current?: boolean
  children?: ReactNode
}

/**
 * 给孩子用的按钮。每根手指单独处理，手掌搭在屏幕上时另一只手仍能点；
 * 手指滑动一点也算点中。
 */
export function Tap({ label, onTap, className = '', style, disabled, current, children }: Props) {
  const finger = useRef<number | null>(null)
  const [pressed, setPressed] = useState(false)
  const release = () => { finger.current = null; setPressed(false) }

  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current || undefined}
      className={`tap ${pressed ? 'is-pressed' : ''} ${className}`}
      style={style}
      disabled={disabled}
      onPointerDown={(e) => {
        if (finger.current !== null || isPalm(e) || e.button !== 0) return
        finger.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        setPressed(true)
      }}
      onPointerUp={(e) => {
        lastPointerAt = performance.now()
        if (finger.current !== e.pointerId) return
        release()
        const r = e.currentTarget.getBoundingClientRect()
        const inside =
          e.clientX > r.left - SLOP && e.clientX < r.right + SLOP && e.clientY > r.top - SLOP && e.clientY < r.bottom + SLOP
        if (inside) onTap()
      }}
      onPointerCancel={release}
      // 键盘和旁白（VoiceOver）只触发 click；触摸后跟来的 click 要忽略
      onClick={() => { if (performance.now() - lastPointerAt > 700) onTap() }}
    >
      {children}
    </button>
  )
}
