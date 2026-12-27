import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { sfx } from '../lib/sfx'
import { say, stopSpeaking } from '../lib/speech'
import {
  binLine, binName, fits, makeShapes, SHAPES_HINT, SHAPES_PRAISE, SHAPES_PROMPT, shapesReveal, type Bin, type Piece, type ShapesQuestion,
} from '../questions/shapes'
import { Shape } from '../ui/Shape'
import { isPalm, Tap } from '../ui/Tap'
import type { BoardProps, GameDef } from './types'

const SNAP = 60
const AT_REST = { x: 0, y: 0 }

function ShapesBoard({ q, phase, onRight, onWrong }: BoardProps<ShapesQuestion>) {
  const [placed, setPlaced] = useState<Record<number, number>>({})
  const [offsets, setOffsets] = useState<Record<number, { x: number; y: number }>>({})
  const [dragging, setDragging] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const drags = useRef(new Map<number, { piece: number; x: number; y: number }>())
  const flying = useRef(new Set<number>())
  const mistakes = useRef<Record<number, number>>({})
  const placedRef = useRef<Record<number, number>>({})
  const binEls = useRef(new Map<number, HTMLElement>())
  const pieceEls = useRef(new Map<number, HTMLElement>())
  const alive = useRef(true)

  useEffect(() => { alive.current = true; return () => { alive.current = false } }, [])

  const moveTo = (id: number, offset: { x: number; y: number }) => setOffsets((o) => ({ ...o, [id]: offset }))

  /** 让图形飞进盒子，落稳后登记；全部放完就算答对 */
  const flyInto = async (piece: Piece, bin: Bin, explain?: string) => {
    flying.current.add(piece.id)
    const el = pieceEls.current.get(piece.id)!
    const from = el.parentElement!.getBoundingClientRect()
    const to = binEls.current.get(bin.id)!.getBoundingClientRect()
    moveTo(piece.id, {
      x: to.left + to.width / 2 - (from.left + from.width / 2),
      y: to.top + to.height / 2 - (from.top + from.height / 2),
    })
    const speech = explain ? say(explain) : undefined
    await new Promise((r) => setTimeout(r, explain ? 700 : 220))
    if (!alive.current) return
    sfx.snap()
    placedRef.current = { ...placedRef.current, [piece.id]: bin.id }
    setPlaced(placedRef.current)
    await speech
    if (alive.current && Object.keys(placedRef.current).length === q.pieces.length) onRight()
  }

  const tryPlace = async (piece: Piece, bin: Bin) => {
    if (flying.current.has(piece.id)) return
    setSelected(null)
    if (fits(piece, bin)) return flyInto(piece, bin)
    moveTo(piece.id, AT_REST)
    const n = (mistakes.current[piece.id] ?? 0) + 1
    mistakes.current[piece.id] = n
    if (n < 2) return void onWrong(SHAPES_HINT)
    // 同一个图形放错两次：演示给孩子看
    flying.current.add(piece.id)
    void onWrong('')
    await flyInto(piece, q.bins.find((b) => fits(piece, b))!, shapesReveal(piece))
  }

  const binAt = (x: number, y: number): Bin | undefined => {
    let best: Bin | undefined
    let bestDistance = Infinity
    for (const bin of q.bins) {
      const r = binEls.current.get(bin.id)!.getBoundingClientRect()
      if (x < r.left - SNAP || x > r.right + SNAP || y < r.top - SNAP || y > r.bottom + SNAP) continue
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2))
      if (d < bestDistance) { best = bin; bestDistance = d }
    }
    return best
  }

  const down = (e: PointerEvent<HTMLElement>, piece: Piece) => {
    if (isPalm(e) || e.button !== 0 || flying.current.has(piece.id) || phase === 'done') return
    if ([...drags.current.values()].some((d) => d.piece === piece.id)) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drags.current.set(e.pointerId, { piece: piece.id, x: e.clientX, y: e.clientY })
    setDragging((l) => [...l, piece.id])
    sfx.tap()
  }
  const move = (e: PointerEvent) => {
    const d = drags.current.get(e.pointerId)
    if (d) moveTo(d.piece, { x: e.clientX - d.x, y: e.clientY - d.y })
  }
  const end = (e: PointerEvent, piece: Piece, cancelled = false) => {
    const d = drags.current.get(e.pointerId)
    if (!d) return
    drags.current.delete(e.pointerId)
    setDragging((l) => l.filter((id) => id !== piece.id))
    if (!cancelled && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 14) {
      // 只是点了一下：选中它，再点盒子也能放
      moveTo(piece.id, AT_REST)
      setSelected((s) => (s === piece.id ? null : piece.id))
      return
    }
    // 用图形中心判断，比手指位置更贴近孩子看到的
    const r = pieceEls.current.get(piece.id)!.getBoundingClientRect()
    const bin = cancelled ? undefined : binAt(r.left + r.width / 2, r.top + r.height / 2)
    if (bin) void tryPlace(piece, bin)
    else moveTo(piece.id, AT_REST)
  }

  const tapBin = (bin: Bin) => {
    const piece = q.pieces.find((p) => p.id === selected)
    if (piece) return void tryPlace(piece, bin)
    stopSpeaking()
    void say(binLine(bin))
  }

  return (
    <>
      <div className={`bins bins-${q.bins.length}`}>
        {q.bins.map((bin) => (
          <div key={bin.id} className="bin-wrap" ref={(el) => { if (el) binEls.current.set(bin.id, el) }}>
            <Tap
              label={`${binName(bin)}盒子`}
              className={`bin ${selected !== null ? 'is-waiting' : ''}`}
              disabled={phase === 'done'}
              onTap={() => tapBin(bin)}
            >
              <span className="bin-sign"><Shape id={bin.shape.id} fill={bin.color.hex} /></span>
              <span className="bin-inside">
                {q.pieces.filter((p) => placed[p.id] === bin.id).map((p) => (
                  <span key={p.id} className="bin-piece"><Shape id={p.shape.id} fill={p.color.hex} /></span>
                ))}
              </span>
            </Tap>
          </div>
        ))}
      </div>
      <div className="tray">
        {q.pieces.map((piece) => {
          const o = offsets[piece.id] ?? AT_REST
          const isDragging = dragging.includes(piece.id)
          return (
            <div key={piece.id} className="tray-slot">
              {placed[piece.id] === undefined && (
                <div
                  ref={(el) => { if (el) pieceEls.current.set(piece.id, el) }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${piece.color.name}的${piece.shape.name}`}
                  aria-pressed={selected === piece.id}
                  className={`piece ${isDragging ? 'is-dragging' : ''} ${selected === piece.id ? 'is-selected' : ''}`}
                  style={{ transform: `translate(${o.x}px, ${o.y}px)` }}
                  onPointerDown={(e) => down(e, piece)}
                  onPointerMove={move}
                  onPointerUp={(e) => end(e, piece)}
                  onPointerCancel={(e) => end(e, piece, true)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelected(piece.id) }}
                >
                  <Shape id={piece.shape.id} fill={piece.color.hex} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

export const shapesGame: GameDef<ShapesQuestion> = {
  id: 'shapes',
  name: '形状颜色',
  backdrop: 'playroom',
  generate: makeShapes,
  key: (q) => q.bins.map((b) => `${b.color.id}${b.shape.id}`).sort().join() + q.pieces[0].shape.id,
  prompt: () => SHAPES_PROMPT,
  praise: () => SHAPES_PRAISE,
  reveal: () => null,
  selfReveal: true,
  Board: ShapesBoard,
}
