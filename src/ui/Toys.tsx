import type { ReactNode } from 'react'
import type { GameId } from '../lib/state'
import { Awning, Cloud, Star } from './Park'
import { C } from './palette'

const Apple = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-26C16-44 52-36 52 4C52 40 24 56 0 46C-24 56-52 40-52 4C-52-36-16-44 0-26z" fill={C.red} />
    <path d="M30-20q12 8 10 26" stroke="#FF8F7E" strokeWidth="8" strokeLinecap="round" fill="none" />
    <path d="M0-24q0-20 8-30" stroke={C.trunk} strokeWidth="7" strokeLinecap="round" fill="none" /><path d="M10-42q18-22 38-10q-16 20-38 10z" fill={C.green} />
  </g>
)
const Bead = ({ x, y, fill }: { x: number; y: number; fill: string }) => <rect x={x} y={y - 13} width="17" height="26" rx="8" fill={fill} />
const Letter = ({ x, y, fill, ink = '#fff', children }: { x: number; y: number; fill: string; ink?: string; children: string }) => (
  <g>
    <rect x={x} y={y} width="58" height="58" rx="11" fill={fill} />
    <text x={x + 29} y={y + 45} textAnchor="middle" fontSize="46" fill={ink}>{children}</text>
  </g>
)
const Triangle = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y - 11}l12 21h-24z`} fill={C.green} stroke={C.green} strokeWidth="5" strokeLinejoin="round" />

/** 每个游戏在小摊上摆的玩具，都画在 180×140 的范围里 */
const ART: Record<GameId, ReactNode> = {
  count: <>
    <path d="M44 60a46 50 0 0 1 92 0" stroke={C.trunk} strokeWidth="9" fill="none" />
    <Apple x={60} y={56} s={0.52} /><Apple x={118} y={54} s={0.52} /><Apple x={90} y={44} s={0.56} />
    <path d="M26 72h128l-14 56q-2 6-10 6H50q-8 0-10-6z" fill={C.wood} /><path d="M32 92h116M37 112h106" stroke={C.woodDeep} strokeWidth="6" /><rect x="20" y="64" width="140" height="16" rx="8" fill={C.woodDeep} />
  </>,
  shapes: <>
    <rect x="22" y="78" width="60" height="56" rx="7" fill={C.blue} /><rect x="96" y="78" width="62" height="56" rx="7" fill={C.red} />
    <circle cx="127" cy="106" r="16" fill="#fff" /><Star x={52} y={107} r={16} fill="#fff" />
    <rect x="54" y="42" width="74" height="34" rx="6" fill={C.yellow} /><path d="M91 6l31 32H60z" fill={C.green} stroke={C.green} strokeWidth="7" strokeLinejoin="round" />
  </>,
  pattern: <>
    <path d="M6 134h168" stroke={C.ink} strokeWidth="6" strokeLinecap="round" /><rect x="12" y="78" width="52" height="36" rx="7" fill={C.yellow} />
    <circle cx="28" cy="67" r="13" fill={C.red} /><circle cx="50" cy="67" r="13" fill={C.blue} /><path d="M62 104h14" stroke={C.ink} strokeWidth="7" />
    <path d="M76 40h40v34h42q12 0 12 14v26H76z" fill={C.red} /><rect x="70" y="30" width="54" height="13" rx="6" fill={C.ink} /><rect x="85" y="50" width="22" height="22" rx="5" fill="#fff" />
    <path d="M140 74l-6-26h24l-6 26z" fill={C.ink} />
    {[[28, 120, 12], [52, 120, 12], [98, 116, 17], [148, 119, 13]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill={C.ink} /><circle cx={x} cy={y} r="5" fill="#fff" /></g>)}
  </>,
  odd: <>
    <path d="M118 92l34 34" stroke={C.redDeep} strokeWidth="20" strokeLinecap="round" /><circle cx="84" cy="62" r="56" fill={C.blueDeep} /><circle cx="84" cy="62" r="43" fill="#EAF6FF" />
    <g fill={C.yellow}><circle cx="68" cy="47" r="11" /><circle cx="100" cy="47" r="11" /><circle cx="68" cy="78" r="11" /></g><Star x={100} y={78} r={12} fill={C.red} />
  </>,
  listen: <>
    <path d="M54 40L40 8" stroke={C.ink} strokeWidth="6" strokeLinecap="round" /><circle cx="40" cy="9" r="8" fill={C.yellow} /><path d="M62 38q28-28 58 0" stroke={C.ink} strokeWidth="8" fill="none" />
    <rect x="16" y="36" width="148" height="98" rx="20" fill={C.red} /><circle cx="62" cy="85" r="33" fill="#fff" /><circle cx="62" cy="85" r="20" fill={C.ink} /><circle cx="62" cy="85" r="7" fill="#fff" />
    <rect x="106" y="54" width="44" height="22" rx="6" fill="#fff" /><path d="M124 58v14" stroke={C.red} strokeWidth="5" /><circle cx="116" cy="103" r="11" fill={C.yellow} /><circle cx="144" cy="103" r="11" fill={C.yellow} />
  </>,
  poem5: <>
    <ellipse cx="90" cy="121" rx="84" ry="14" fill={C.blue} />
    <path d="M24 74C40 64 60 78 92 72C104 68 100 40 100 28A20 20 0 0 1 140 26C142 60 146 78 140 96C132 122 60 126 40 108C30 98 26 88 24 74z" fill="#fff" />
    <path d="M50 84q24-8 54 0q-8 24-32 22q-16-4-22-22z" fill="#DCEBF0" /><path d="M136 18l28 10q-6 10-27 8z" fill={C.orange} stroke={C.orange} strokeWidth="4" strokeLinejoin="round" />
    <path d="M112 9q9-7 18 0" stroke={C.red} strokeWidth="9" strokeLinecap="round" fill="none" /><circle cx="125" cy="24" r="5" fill={C.ink} />
  </>,
  words: <>
    <path d="M44 26l6 32-24 4zM136 26l-6 32 24 4z" fill={C.orange} stroke={C.orange} strokeWidth="14" strokeLinejoin="round" /><ellipse cx="90" cy="80" rx="66" ry="54" fill={C.orange} />
    <path d="M90 30v18M72 33l3 14M108 33l-3 14" stroke="#B9540F" strokeWidth="7" strokeLinecap="round" /><circle cx="64" cy="76" r="8" fill={C.ink} /><circle cx="116" cy="76" r="8" fill={C.ink} />
    <ellipse cx="90" cy="102" rx="28" ry="20" fill="#FFE1C4" /><path d="M83 92h14l-7 8z" fill={C.ink} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" /><path d="M78 106q6 7 12 0q6 7 12 0" stroke={C.ink} strokeWidth="4" strokeLinecap="round" fill="none" />
  </>,
  colors: <>
    {[[C.red, 78], [C.yellow, 59], [C.green, 40], [C.blue, 21]].map(([f, r]) => <path key={r} d={`M${90 - Number(r)} 116a${r} ${r} 0 0 1 ${2 * Number(r)} 0`} stroke={String(f)} strokeWidth="19.500" fill="none" />)}
    <Cloud x={26} y={122} s={0.4} /><Cloud x={156} y={122} s={0.4} />
  </>,
  sum: <>
    <path d="M24 34h132M24 70h132M24 106h132" stroke={C.ink} strokeWidth="5" /><path d="M20 12v122M160 12v122" stroke={C.woodDeep} strokeWidth="14" strokeLinecap="round" /><path d="M10 134h160" stroke={C.woodDeep} strokeWidth="10" strokeLinecap="round" />
    {[30, 49, 68].map((x) => <Bead key={x} x={x} y={34} fill={C.red} />)}{[114, 133].map((x) => <Bead key={x} x={x} y={34} fill={C.yellow} />)}
    {[30, 49].map((x) => <Bead key={x} x={x} y={70} fill={C.blue} />)}{[95, 114, 133].map((x) => <Bead key={x} x={x} y={70} fill={C.green} />)}
    {[30, 49, 68, 87].map((x) => <Bead key={x} x={x} y={106} fill={C.yellow} />)}<Bead x={133} y={106} fill={C.red} />
  </>,
  bond: <>
    <rect x="6" y="32" width="168" height="84" rx="16" fill={C.woodDeep} /><rect x="6" y="26" width="168" height="82" rx="16" fill={C.wood} />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={27 + (i % 5) * 31.5} cy={i < 5 ? 48 : 86} r="13" fill={i < 6 ? C.red : '#F3C693'} />)}
  </>,
  sudoku: <>
    <rect x="24" y="8" width="132" height="130" rx="16" fill={C.blueDeep} /><rect x="24" y="2" width="132" height="130" rx="16" fill={C.blue} />
    {Array.from({ length: 9 }, (_, i) => {
      const x = 33 + (i % 3) * 39
      const y = 10 + Math.floor(i / 3) * 39
      const kind = (i + Math.floor(i / 3)) % 3
      return (
        <g key={i}>
          <rect x={x} y={y} width="36" height="36" rx="7" fill={i === 4 ? C.yellow : '#fff'} />
          {i !== 4 && (kind === 0 ? <circle cx={x + 18} cy={y + 18} r="11" fill={C.red} /> : kind === 1 ? <Star x={x + 18} y={y + 19} r={12} fill={C.yellow} /> : <Triangle x={x + 18} y={y + 18} />)}
        </g>
      )
    })}
  </>,
  matrix: <>
    <path d="M30 14h50v0a12 12 0 0 0 0 24h0v0h0v24H30a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill={C.red} stroke={C.red} strokeWidth="4" strokeLinejoin="round" />
    <path d="M92 14h58a6 6 0 0 1 6 6v42h-22a12 12 0 0 1-24 0H92z" fill={C.yellow} stroke={C.yellow} strokeWidth="4" strokeLinejoin="round" />
    <path d="M24 74h22a12 12 0 0 0 24 0h12v58H30a6 6 0 0 1-6-6z" fill={C.green} stroke={C.green} strokeWidth="4" strokeLinejoin="round" />
    <path d="M94 84h62v42a6 6 0 0 1-6 6H94z" fill="#fff" stroke={C.blue} strokeWidth="5" strokeDasharray="10 8" strokeLinejoin="round" />
    <text x="125" y="123" textAnchor="middle" fontSize="42" fill={C.blue}>?</text>
  </>,
  hanzi: <>
    <rect x="28" y="8" width="124" height="130" rx="14" fill={C.redDeep} /><rect x="28" y="2" width="124" height="130" rx="14" fill="#fff" />
    <path d="M38 67h104M90 12v110M40 14l100 106M140 14L40 120" stroke="#F7B7A8" strokeWidth="3" strokeDasharray="7 6" />
    <text className="kai" x="90" y="101" textAnchor="middle" fontSize="94" fill={C.ink}>山</text>
  </>,
  poem6: <>
    <circle cx="144" cy="34" r="22" fill={C.yellow} /><ellipse cx="90" cy="126" rx="84" ry="13" fill={C.blue} />
    <g fill="#fff"><path d="M56 96h68v32H56zM62 62h56v26H62zM68 32h44v22H68z" /></g>
    <path d="M66 100v28M90 100v28M114 100v28M72 64v22M90 64v22M108 64v22M77 34v18M103 34v18" stroke={C.red} strokeWidth="7" />
    <g fill={C.ink} stroke={C.ink} strokeWidth="5" strokeLinejoin="round"><path d="M90 6l28 22H62zM60 54h60l12 10H48zM54 88h72l12 11H42z" /></g><circle cx="90" cy="6" r="6" fill={C.red} />
  </>,
  letters: <><Letter x={26} y={76} fill={C.red}>A</Letter><Letter x={94} y={76} fill={C.blue}>B</Letter><Letter x={60} y={10} fill={C.yellow} ink={C.ink}>C</Letter></>,
  sentences: <>
    <path d="M28 10h78a18 18 0 0 1 18 18v26a18 18 0 0 1-18 18H56l-22 20v-20h-6a18 18 0 0 1-18-18V28a18 18 0 0 1 18-18z" fill={C.red} />
    <text x="67" y="56" textAnchor="middle" fontSize="42" fill="#fff">Hello</text>
    <path d="M94 80h58a18 18 0 0 1 18 18v10a18 18 0 0 1-18 18h-4v14l-18-14H94a18 18 0 0 1-18-18V98a18 18 0 0 1 18-18z" fill={C.blue} />
    <text x="123" y="117" textAnchor="middle" fontSize="36" fill="#fff">Hi!</text>
  </>,
}

export const Toy = ({ id }: { id: GameId }) => <svg className="toy" viewBox="0 0 180 140" aria-hidden="true">{ART[id]}</svg>

/** 小摊的棚子，颜色由科目决定 */
export const StallRoof = () => (
  <svg className="stall-roof" viewBox="0 0 240 78" preserveAspectRatio="none" aria-hidden="true"><Awning w={240} h={56} stripes={6} fill="var(--main)" inset={16} /></svg>
)
