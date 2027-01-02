import { memo, type ReactNode } from 'react'
import type { GradeId, SubjectId } from '../games'

/** 底图只用两种颜色：比本科底色重一点的颜色，和白色 */
const T = 'var(--tint)'
const W = '#fff'
const line = (d: string, stroke = T, width = 7) => <path d={d} stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" />
const solid = (d: string, fill = T) => <path d={d} fill={fill} stroke={fill} strokeWidth="4" strokeLinejoin="round" />
const dot = (x: number, y: number, r: number, fill = T) => <circle key={`${x}-${y}-${r}`} cx={x} cy={y} r={r} fill={fill} />
const box = (x: number, y: number, w: number, h: number, fill = T, rx = 6) => <rect key={`${x}-${y}-${w}-${h}`} x={x} y={y} width={w} height={h} rx={rx} fill={fill} />
const text = (x: number, y: number, size: number, t: string, fill = W, kai = false) => <text className={kai ? 'kai' : undefined} x={x} y={y} fontSize={size} textAnchor="middle" fill={fill}>{t}</text>
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

interface Wall { big: [ReactNode, ReactNode, ReactNode?]; small: [string, string, string, string] }

/** big 是大图，画在 100×100 里；small 是散在空处的小字。都和这个年级学的有关 */
const WALLS: Record<SubjectId, Record<GradeId, Wall>> = {
  math: {
    middle: { small: ['1', '2', '3', '5'], big: [
      <>{box(6, 52, 42, 42)}{dot(74, 73, 21)}{solid('M27 8l24 38H3z')}{box(18, 64, 18, 18, W)}</>,
      <>{[24, 40, 56, 72].map((h, i) => box(6 + i * 23, 94 - h, 18, h))}{range(4).map((i) => dot(15 + i * 23, 84, 4, W))}</>,
      <>{dot(30, 62, 26)}{dot(72, 68, 22)}{line('M30 36q0-16 10-22M72 46q0-14 9-20')}</>] },
    senior: { small: ['10', '+', '7', '='], big: [
      <>{box(8, 8, 84, 84, T, 16)}{[[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]].map(([x, y]) => dot(x, y, 8, W))}</>,
      <>{range(10).map((i) => box(4 + (i % 5) * 19, 26 + Math.floor(i / 5) * 24, 16, 20, i < 7 ? T : W, 4))}</>,
      <>{line('M6 76H94')}{[14, 38, 62, 86].map((x) => <g key={x}>{line(`M${x} 64v22`)}</g>)}{line('M14 54q12-26 24 0q12-26 24 0', T, 5)}</>] },
    p1: { small: ['+', '12', '−', '20'], big: [
      <>{dot(50, 50, 44)}{dot(50, 50, 34, W)}{line('M50 50V26M50 50l16 12', T, 8)}</>,
      <>{line('M10 8V94M90 8V94', T, 9)}{[24, 50, 76].map((y, r) => <g key={y}>{line(`M10 ${y}H90`, T, 4)}{range(5).map((i) => dot(24 + i * 11 + (i > r + 1 ? 12 : 0), y, 8))}</g>)}</>] },
    p2: { small: ['×', '7×8', '÷', '56'], big: [
      <><g transform="rotate(-28 50 50)">{box(-4, 34, 108, 32)}{range(9).map((i) => <g key={i}>{line(`M${6 + i * 12} 36v${i % 2 ? 9 : 15}`, W, 4)}</g>)}</g></>,
      <>{range(16).map((i) => box(6 + (i % 4) * 23, 6 + Math.floor(i / 4) * 23, 19, 19, i % 4 < 3 && i < 12 ? T : W, 4))}</>] },
    p3: { small: ['1/4', '24', '□', '3/8'], big: [
      <>{dot(50, 50, 44)}{solid('M56 44V4a40 40 0 0 1 40 40z', W)}{line('M50 50H8M50 50v42', W, 5)}</>,
      <>{box(8, 22, 84, 56, W)}{line('M8 22H92V78H8zM8 41H92M8 60H92M29 22V78M50 22V78M71 22V78', T, 5)}</>] },
    p4: { small: ['0.5', '( )', '60°', '100'], big: [
      <>{solid('M8 88L46 10L94 88z')}{line('M26 86a20 20 0 0 0-9-17', W, 6)}{solid('M46 44L68 76H30z', W)}</>,
      <>{box(16, 6, 68, 90, T, 12)}{box(26, 16, 48, 20, W)}{range(9).map((i) => dot(33 + (i % 3) * 17, 50 + Math.floor(i / 3) * 16, 6, W))}</>] },
    p5: { small: ['x', '=', '2x', '3.6'], big: [
      <>{solid('M50 6L92 28V72L50 96L8 72V28z')}{line('M50 50v44M50 50L10 29M50 50l40-21', W, 6)}</>,
      <>{line('M50 14V86M26 90H74M14 26H86')}{solid('M0 56h30l-5 12H5zM70 56h30l-5 12H75z')}{line('M14 28L2 54M14 28l13 26M86 28L73 54M86 28l12 26', T, 4)}</>] },
    p6: { small: ['π', '%', '3:5', '25%'], big: [
      <>{dot(50, 50, 44)}{line('M50 50H92M50 50L24 18', W, 6)}{dot(50, 50, 6, W)}</>,
      <>{solid('M6 26V80a20 9 0 0 0 40 0V26z')}<ellipse cx="26" cy="26" rx="21" ry="9" fill={W} />{solid('M76 14L98 80a22 9 0 0 1-44 0z')}</>] },
  },
  logic: {
    middle: { small: ['?', '○', '△', '!'], big: [
      <>{solid('M8 30h26a12 12 0 1 1 24 0h28v24a12 12 0 1 0 0 24v16H8z')}</>,
      <>{dot(42, 42, 36)}{dot(42, 42, 25, W)}{line('M70 70l22 22', T, 14)}</>,
      <>{range(5).map((i) => (i % 2 ? box(2 + i * 20, 40, 16, 16) : dot(10 + i * 20, 48, 9)))}{line('M4 74H96', T, 5)}</>] },
    senior: { small: ['?', '→', '4', '↑'], big: [
      <>{line('M8 8H92V92H8V30M30 8V50H52M30 92V70H72V30H52M92 50H72', T, 8)}</>,
      <>{range(9).map((i) => box(6 + (i % 3) * 31, 6 + Math.floor(i / 3) * 31, 27, 27, i % 2 ? W : T))}</>,
      <>{line('M10 80H40V46H70V16', T, 9)}{solid('M70 4l16 22H54z')}</>] },
    p1: { small: ['1', '2', '3', '?'], big: [
      <>{[18, 50, 82].map((x, i) => <g key={x}>{dot(x, 34, 12, i === 1 ? W : T)}{solid(`M${x - 12} 92V66a12 14 0 0 1 24 0v26z`, i === 1 ? W : T)}</g>)}</>,
      <>{[[14, 82], [38, 62], [60, 42], [82, 22]].map(([x, y]) => dot(x, y, 11))}{line('M14 82L82 22', T, 4)}</>] },
    p2: { small: ['?', '2', '4', '8'], big: [
      <>{solid('M18 54q2-38 32-38t32 38z')}{solid('M4 56h92q-8 16-46 16T4 56z')}{line('M20 50h60', W, 7)}</>,
      <>{line('M28 70L78 12M72 70L22 12', T, 9)}{dot(22, 80, 14)}{dot(78, 80, 14)}{dot(22, 80, 6, W)}{dot(78, 80, 6, W)}</>] },
    p3: { small: ['□', '?', '6', '△'], big: [
      <><circle cx="36" cy="50" r="30" fill={T} /><circle cx="64" cy="50" r="30" fill="none" stroke={T} strokeWidth="7" />{solid('M50 26a30 30 0 0 1 0 48a30 30 0 0 1 0-48z', W)}</>,
      <>{line('M28 48V32a22 22 0 0 1 44 0v16', T, 10)}{box(16, 46, 68, 48, T, 10)}{dot(50, 66, 8, W)}{line('M50 68v12', W, 7)}</>] },
    p4: { small: ['km', '?', '→', '35'], big: [
      <>{line('M20 8H80M20 92H80', T, 9)}{solid('M26 12H74L54 50L74 88H26L46 50z')}{solid('M40 82h20l-10-14z', W)}</>,
      <>{solid('M36 96L46 6h8l10 90z')}{line('M50 20v12M50 44v14M50 72v16', W, 5)}{solid('M4 30h22v18H4zM74 52h22v18H74z')}</>] },
    p5: { small: ['1', '4', '9', '16'], big: [
      <>{[20, 50, 80].map((x) => <g key={x}>{line(`M${x} 90V56`, T, 6)}{dot(x, 40, 15)}</g>)}{line('M4 92H96')}</>,
      <>{solid('M50 8L90 28V72L50 92L10 72V28z')}{line('M50 50V90M50 50L12 29M50 50l38-21', W, 5)}{dot(50, 28, 6, W)}{dot(30, 62, 6, W)}{dot(70, 62, 6, W)}</>] },
    p6: { small: ['1', '3', '5', '-2'], big: [
      <>{range(8).map((i) => <g key={i} transform={`rotate(${i * 45} 42 44)`}>{box(35, 2, 14, 18)}</g>)}{dot(42, 44, 32)}{dot(42, 44, 13, W)}{dot(84, 84, 14)}{dot(84, 84, 5, W)}</>,
      <>{solid('M6 30L50 4L94 30V94H6z')}{range(6).map((i) => dot(26 + (i % 3) * 24, 46 + Math.floor(i / 3) * 28, 9, W))}</>] },
  },
  chinese: {
    middle: { small: ['听', '月', '花', '鸟'], big: [
      <>{dot(44, 46, 38)}<circle cx="60" cy="36" r="30" fill="var(--wall)" />{dot(82, 74, 5)}{dot(90, 18, 4)}</>,
      <>{solid('M50 94V58M50 60C20 60 14 36 26 20c14 6 22 18 24 32c2-14 10-26 24-32c12 16 6 40-24 40z')}{line('M50 92V62')}</>,
      <>{line('M6 30q22-20 44 0t44 0M6 54q22-20 44 0t44 0M6 78q22-20 44 0t44 0')}</>] },
    senior: { small: ['山', '水', '日', '木'], big: [
      <>{line('M80 8L44 62', T, 12)}{solid('M50 60L34 50Q16 70 14 94Q38 86 50 60z')}</>,
      <>{solid('M50 4l28 24H22zM50 28l36 26H14zM50 56l42 28H8z')}{box(20, 84, 60, 12)}</>,
      <>{solid('M4 86L34 26L54 60L68 40L96 86z')}{dot(78, 20, 11)}</>] },
    p1: { small: ['人', '口', '手', '字'], big: [
      <>{box(8, 8, 84, 84, W)}{line('M8 8H92V92H8z')}<path d="M50 12V88M12 50H88" stroke={T} strokeWidth="4" strokeDasharray="7 7" />{text(50, 76, 70, '大', T, true)}</>,
      <><g transform="rotate(38 50 50)">{box(38, 0, 24, 70)}{solid('M38 74h24L50 98z')}{box(38, 10, 24, 8, W, 0)}</g></>] },
    p2: { small: ['春', '风', '夜', '雨'], big: [
      <>{line('M50 2V16M50 84v14')}<ellipse cx="50" cy="50" rx="38" ry="32" fill={T} />{line('M50 20V80M32 24q-12 26 0 52M68 24q12 26 0 52', W, 4)}{box(34, 12, 32, 9)}{box(34, 79, 32, 9)}</>,
      <>{line('M6 10Q50 4 94 14', T, 9)}{[18, 38, 58, 78].map((x, i) => <g key={x}>{line(`M${x} 12q8 ${26 + i * 6} -4 ${56 + (i % 2) * 20}`, T, 4)}{solid(`M${x + 3} 40q10 2 10 14q-10-2-10-14zM${x} 58q-10 2-10 14q10-2 10-14z`)}</g>)}</>] },
    p3: { small: ['成', '飞', '花', '草'], big: [
      <>{solid('M50 90L4 44A64 64 0 0 1 96 44z')}{line('M50 88L24 32M50 88V24M50 88L76 32', W, 4)}{line('M50 90v8')}</>,
      <>{solid('M8 20q22-10 42 4q20-14 42-4v62q-22-10-42 4q-20-14-42-4z')}{line('M50 26v58M20 38q12-4 20 2M20 54q12-4 20 2M60 40q8-6 20-2M60 56q8-6 20-2', W, 4)}</>] },
    p4: { small: ['山', '月', '江', '雪'], big: [
      <>{solid('M4 92L30 34L48 64L66 16L98 92z')}{solid('M66 18l11 26l-9-4l-8 6l-5-4z', W)}</>,
      <>{solid('M0 92V64h10v-10h12v10h10V34h8V24h8v10h8V24h8v10h8v30h10V54h12v10h6v28z')}{solid('M42 92V74a8 9 0 0 1 16 0v18z', W)}</>] },
    p5: { small: ['诗', '风', '舟', '夜'], big: [
      <>{dot(70, 28, 22)}{solid('M6 66H84Q76 88 62 88H26Q12 88 6 66z')}{solid('M24 62q16-26 34 0z')}{line('M2 97q16-8 32 0t32 0t32 0', T, 5)}</>,
      <>{line('M50 96V40', T, 8)}{solid('M50 46C40 34 22 42 8 30C26 14 44 26 50 38C52 18 70 2 92 8C92 30 72 44 50 46z')}</>] },
    p6: { small: ['石', '竹', '玉', '书'], big: [
      <>{line('M34 98V4M62 98V18', T, 10)}{line('M28 36h12M28 68h12M56 48h12M56 78h12', W, 5)}{solid('M36 34q20-22 40-16q-10 20-40 16zM34 62Q14 46 2 54q10 16 32 8z')}</>,
      <>{range(6).map((i) => box(4 + i * 16, 10, 12, 80, T, 4))}{line('M4 30H96M4 70H96', W, 5)}</>] },
  },
  english: {
    middle: { small: ['A', 'b', 'C', 'd'], big: [
      <>{dot(50, 50, 24)}{range(8).map((i) => <g key={i} transform={`rotate(${i * 45} 50 50)`}>{line('M50 16V4', T, 8)}</g>)}</>,
      <>{box(4, 50, 44, 44)}{box(52, 50, 44, 44)}{box(28, 4, 44, 44)}{text(26, 84, 36, 'B')}{text(74, 84, 36, 'C')}{text(50, 38, 36, 'A')}</>,
      <>{solid('M10 88Q10 20 50 20T90 88H72Q72 40 50 40T28 88z')}</>] },
    senior: { small: ['Aa', 'Bb', 'Cc', 'Zz'], big: [
      <>{dot(50, 36, 32)}{solid('M50 66l-7 12h14z')}{line('M50 78q-12 10 0 20', T, 4)}</>,
      <>{solid('M8 10H92V68H46L26 90V68H8z')}{text(50, 52, 34, 'Hi')}</>,
      <>{solid('M50 6l12 30l32 2l-25 20l9 32l-28-18l-28 18l9-32L6 38l32-2z')}</>] },
    p1: { small: ['A', 'B', 'C', 'hi'], big: [
      <>{solid('M14 8l22 18h28L86 8l6 46q0 38-42 40Q8 92 8 54z')}{dot(34, 50, 6, W)}{dot(66, 50, 6, W)}{line('M50 62v6M38 74q12 10 24 0', W, 5)}</>,
      <>{solid('M50 26C66 4 96 18 92 50C88 82 66 96 50 88C34 96 12 82 8 50C4 18 34 4 50 26z')}{line('M50 24Q50 8 62 2', T, 6)}{text(50, 72, 42, 'a')}</>] },
    p2: { small: ['sun', 'go', 'up', 'run'], big: [
      <>{solid('M6 52a44 42 0 0 1 88 0q-11-10-22 0q-11-10-22 0q-11-10-22 0q-11-10-22 0z')}{line('M50 50V84q0 12-14 10')}</>,
      <>{solid('M4 50L50 8L96 50z')}{box(16, 50, 68, 44)}{box(42, 62, 18, 32, W)}{box(24, 58, 12, 12, W)}{box(66, 58, 12, 12, W)}</>] },
    p3: { small: ['bus', 'zoo', 'big', 'car'], big: [
      <>{box(4, 14, 92, 66, T, 10)}{range(4).map((i) => box(12 + i * 20, 22, 15, 15, W, 3))}{range(3).map((i) => box(12 + i * 20, 48, 15, 15, W, 3))}{box(74, 46, 14, 34, W, 3)}{dot(26, 84, 11)}{dot(72, 84, 11)}{dot(26, 84, 4, W)}{dot(72, 84, 4, W)}</>,
      <>{solid('M50 0L68 24H32z')}{box(32, 24, 36, 74, T, 3)}{dot(50, 42, 12, W)}{line('M50 42V35M50 42h6', T, 4)}{line('M42 64v24M50 64v24M58 64v24', W, 4)}</>] },
    p4: { small: ['tea', 'cook', 'yes', 'art'], big: [
      <>{solid('M12 38H74V66q0 22-22 22H34Q12 88 12 66z')}{line('M76 46h8q12 2 8 16q-4 10-18 10')}{line('M4 96H84M32 26q-8-8 0-18M52 26q-8-8 0-18', T, 5)}</>,
      <>{solid('M50 6H90V46L46 92L6 52z')}{dot(74, 22, 7, W)}{text(46, 62, 34, '$')}</>] },
    p5: { small: ['May', 'July', 'why', 'when'], big: [
      <>{box(8, 16, 84, 78, T, 10)}{box(16, 38, 68, 48, W)}{line('M30 6v18M70 6v18')}{range(6).map((i) => dot(30 + (i % 3) * 20, 51 + Math.floor(i / 3) * 20, 5))}</>,
      <>{box(4, 20, 92, 62)}{line('M8 26L50 58L92 26', W, 6)}{solid('M50 70c-16-10-10-20 0-14c10-6 16 4 0 14z', W)}</>] },
    p6: { small: ['dream', 'go!', 'past', 'will'], big: [
      <>{dot(50, 44, 36)}{line('M14 44H86M50 8q-26 36 0 72M50 8q26 36 0 72M20 26q30 12 60 0M20 62q30-12 60 0', W, 4)}{line('M50 82v10M30 96H70')}</>,
      <>{solid('M4 48L96 10L66 90L46 62z')}{line('M46 62L94 12', W, 5)}{line('M34 74L18 94M50 80L42 96', T, 5)}</>] },
  },
}

/** 小摊的底图：墙纸按科目分（方格本、圆点、田字格、四线格），图案按科目和年级分 */
export const Wall = memo(({ subject, grade }: { subject: SubjectId; grade: GradeId }) => {
  const { big, small } = WALLS[subject][grade]
  return (
    <div className={`wall wall-${subject}`} aria-hidden="true">
      {small.map((t, i) => <span key={i} className={`wall-word word-${i} ${subject === 'chinese' ? 'kai' : ''}`}>{t}</span>)}
      {big.map((art, i) => <svg key={`${grade}-${i}`} className={`wall-art art-${i}`} viewBox="-4 -4 108 108">{art}</svg>)}
    </div>
  )
})
