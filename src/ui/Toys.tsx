import type { ReactNode } from 'react'
import type { GameId, PreschoolId, PrimaryId } from '../lib/state'
import { primaryGames } from '../primary'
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
const ART: Record<PreschoolId, ReactNode> = {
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
  compare: <>
    <path d="M90 22v96" stroke={C.woodDeep} strokeWidth="11" strokeLinecap="round" /><path d="M54 132h72q-6-18-36-18t-36 18z" fill={C.woodDeep} stroke={C.woodDeep} strokeWidth="6" strokeLinejoin="round" />
    <path d="M28 54L152 30" stroke={C.wood} strokeWidth="10" strokeLinecap="round" /><circle cx="90" cy="42" r="9" fill={C.red} />
    <path d="M30 56L10 88M30 56l22 32M150 32l-20 32M150 32l22 32" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
    <circle cx="18" cy="76" r="11" fill={C.red} /><circle cx="43" cy="76" r="11" fill={C.red} /><circle cx="30" cy="59" r="11" fill={C.red} /><circle cx="151" cy="52" r="11" fill={C.red} />
    <path d="M0 86h62q-6 22-31 22T0 86zM120 62h60q-6 22-30 22t-30-22z" fill={C.blue} />
  </>,
  gone: <>
    <rect x="14" y="8" width="152" height="126" rx="10" fill={C.ink} /><ellipse cx="90" cy="122" rx="62" ry="12" fill="#3B5580" />
    <text x="90" y="104" textAnchor="middle" fontSize="80" fill={C.yellow}>?</text>
    <path d="M14 20h46q2 62-34 84l-2 26H14zM166 20h-46q-2 62 34 84l2 26h10z" fill={C.red} /><path d="M30 24v66M150 24v66" stroke={C.redDeep} strokeWidth="7" strokeLinecap="round" />
    <rect x="6" y="4" width="168" height="20" rx="10" fill={C.redDeep} />
  </>,
  story: <>
    <path d="M90 38C70 22 34 22 10 32v88c26-10 60-8 80 6 20-14 54-16 80-6V32c-24-10-60-10-80 6z" fill={C.blueDeep} stroke={C.blueDeep} strokeWidth="8" strokeLinejoin="round" />
    <path d="M90 36C72 22 40 20 18 28v82c26-8 54-6 72 6zM90 36c18-14 50-16 72-8v82c-26-8-54-6-72 6z" fill="#fff" /><path d="M90 36v80" stroke="#C9D8E6" strokeWidth="5" />
    <Star x={54} y={62} r={19} fill={C.yellow} /><path d="M36 94h34M108 54h38M108 72h38M108 90h26" stroke="#9FB4D0" strokeWidth="7" strokeLinecap="round" />
  </>,
  sizes: <>
    <rect x="10" y="22" width="78" height="78" rx="12" fill={C.blue} /><circle cx="118" cy="92" r="42" fill={C.red} />
    <Star x={140} y={34} r={26} fill={C.yellow} /><Triangle x={40} y={121} /><circle cx="70" cy="122" r="11" fill={C.red} />
  </>,
  line: <>
    <path d="M4 126h172" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    {[[C.red, 6, '1'], [C.yellow, 64, '2'], [C.blue, 122, '3']].map(([f, x, t]) => (
      <g key={t}>
        <rect x={Number(x)} y="38" width="52" height="66" rx="9" fill={String(f)} /><rect x={Number(x) + 7} y="45" width="38" height="44" rx="6" fill="#fff" />
        <text x={Number(x) + 26} y="83" textAnchor="middle" fontSize="42" fill={C.ink}>{t}</text>
        <circle cx={Number(x) + 13} cy="110" r="10" fill={C.ink} /><circle cx={Number(x) + 39} cy="110" r="10" fill={C.ink} />
      </g>
    ))}
    <path d="M56 98h10M114 98h10" stroke={C.ink} strokeWidth="7" />
  </>,
  path: <>
    <rect x="14" y="6" width="152" height="130" rx="16" fill={C.greenDeep} /><rect x="14" y="0" width="152" height="130" rx="16" fill={C.green} />
    <path d="M42 100h48V62h46V38" stroke={C.path} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M42 100h34M90 92V74M100 62h22" stroke={C.red} strokeWidth="7" strokeLinecap="round" strokeDasharray="2 14" fill="none" />
    <circle cx="42" cy="100" r="15" fill={C.yellow} /><circle cx="37" cy="97" r="3" fill={C.ink} /><path d="M46 98l11 4-10 5z" fill={C.orange} /><Star x={136} y={34} r={18} fill={C.yellow} />
  </>,
  magic: <>
    <path d="M36 122L112 46" stroke={C.ink} strokeWidth="14" strokeLinecap="round" /><path d="M100 58l12-12" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
    <Star x={132} y={30} r={24} fill={C.yellow} /><Star x={70} y={30} r={11} fill={C.red} /><Star x={164} y={78} r={9} fill={C.blue} />
    <rect x="86" y="68" width="66" height="66" rx="12" fill={C.redDeep} /><rect x="86" y="63" width="66" height="66" rx="12" fill="#fff" />
    <text className="kai" x="119" y="116" textAnchor="middle" fontSize="54" fill={C.ink}>明</text>
  </>,
  spell: <>
    <rect x="4" y="96" width="172" height="34" rx="10" fill={C.woodDeep} /><rect x="4" y="90" width="172" height="30" rx="10" fill={C.wood} />
    <Letter x={6} y={38} fill={C.green}>c</Letter><rect x="64" y="40" width="54" height="54" rx="11" fill="#fff" stroke={C.ink} strokeWidth="5" strokeDasharray="10 8" /><Letter x={118} y={38} fill={C.blue}>t</Letter>
    <g transform="translate(62 -8) rotate(8 29 29)"><Letter x={0} y={0} fill={C.red}>a</Letter></g>
  </>,
}

const ICONS = Object.fromEntries(primaryGames.map(({ id, game }) => [id, game.icon])) as Record<PrimaryId, string>
/** 小学的玩具：每科两种道具，上面写着这个游戏的代表字 */
const PROPS: Record<string, { art: ReactNode; x: number; y: number; w: number; size: number; ink: string }> = {
  'math-1': { x: 90, y: 62, w: 118, size: 50, ink: '#fff', art: <><path d="M44 100l-14 36M136 100l14 36" stroke={C.woodDeep} strokeWidth="10" strokeLinecap="round" /><rect x="12" y="10" width="156" height="102" rx="12" fill={C.wood} /><rect x="22" y="20" width="136" height="82" rx="6" fill={C.greenDeep} /><rect x="110" y="104" width="34" height="9" rx="4" fill="#fff" /></> },
  'math-2': { x: 94, y: 74, w: 92, size: 48, ink: C.ink, art: <><rect x="32" y="12" width="124" height="122" rx="14" fill={C.yellowDeep} /><rect x="32" y="6" width="124" height="120" rx="14" fill={C.yellow} /><rect x="46" y="20" width="98" height="92" rx="8" fill="#fff" />{[24, 48, 72, 96].map((y) => <circle key={y} cx="34" cy={y + 6} r="6" fill={C.ink} />)}</> },
  'logic-1': { x: 76, y: 60, w: 74, size: 42, ink: C.ink, art: <><path d="M114 98l38 34" stroke={C.redDeep} strokeWidth="18" strokeLinecap="round" /><circle cx="76" cy="62" r="54" fill={C.blueDeep} /><circle cx="76" cy="62" r="43" fill="#fff" /></> },
  'logic-2': { x: 90, y: 56, w: 76, size: 42, ink: C.ink, art: <><path d="M90 4a52 52 0 0 1 28 96v10H62v-10A52 52 0 0 1 90 4z" fill={C.yellow} /><rect x="64" y="110" width="52" height="10" rx="5" fill={C.ink} /><rect x="70" y="124" width="40" height="10" rx="5" fill={C.ink} /><path d="M22 30L10 22M158 30l12-8M18 70H4M162 70h14" stroke={C.yellowDeep} strokeWidth="7" strokeLinecap="round" /></> },
  'chinese-1': { x: 96, y: 64, w: 86, size: 50, ink: '#fff', art: <><rect x="36" y="14" width="116" height="122" rx="12" fill={C.redDeep} /><path d="M46 112h102v16H46z" fill="#fff" /><rect x="36" y="6" width="116" height="110" rx="12" fill={C.red} /><rect x="36" y="6" width="16" height="110" rx="8" fill={C.redDeep} /></> },
  'chinese-2': { x: 90, y: 70, w: 108, size: 46, ink: C.ink, art: <><rect x="24" y="24" width="132" height="92" fill={C.path} />{[14, 146].map((x) => <g key={x}><rect x={x} y="12" width="20" height="116" rx="8" fill={C.woodDeep} /><circle cx={x + 10} cy="10" r="7" fill={C.red} /><circle cx={x + 10} cy="130" r="7" fill={C.red} /></g>)}</> },
  'english-1': { x: 90, y: 60, w: 118, size: 46, ink: '#fff', art: <><rect x="32" y="26" width="140" height="92" rx="14" fill={C.greenDeep} transform="rotate(6 102 72)" /><rect x="14" y="14" width="150" height="92" rx="14" fill={C.green} /></> },
  'english-3': { x: 90, y: 70, w: 1, size: 1, ink: C.ink, art: <><path d="M36 84V70a54 54 0 0 1 108 0v14" stroke={C.ink} strokeWidth="13" strokeLinecap="round" fill="none" /><rect x="20" y="74" width="36" height="54" rx="15" fill={C.red} /><rect x="124" y="74" width="36" height="54" rx="15" fill={C.red} /><path d="M82 112V76l30-8v34" stroke={C.green} strokeWidth="8" strokeLinejoin="round" fill="none" /><circle cx="74" cy="112" r="11" fill={C.green} /><circle cx="104" cy="103" r="11" fill={C.green} /></> },
  'english-4': { x: 52, y: 50, w: 54, size: 34, ink: '#fff', art: <><path d="M76 50C112 50 72 96 106 96" stroke={C.ink} strokeWidth="7" strokeDasharray="2 13" strokeLinecap="round" fill="none" /><rect x="16" y="18" width="72" height="62" rx="12" fill={C.blue} /><rect x="94" y="64" width="72" height="62" rx="12" fill={C.yellow} /><Star x={130} y={97} r={19} fill="#fff" /></> },
  'english-5': { x: 90, y: 30, w: 1, size: 1, ink: '#fff', art: <><Letter x={4} y={66} fill={C.red}>a</Letter><Letter x={61} y={66} fill={C.yellow} ink={C.ink}>b</Letter><Letter x={118} y={66} fill={C.blue}>c</Letter><g transform="rotate(-8 90 32)"><Letter x={61} y={4} fill={C.green}>d</Letter></g></> },
  'english-6': { x: 48, y: 60, w: 50, size: 30, ink: C.ink, art: <><path d="M90 26C66 10 34 10 10 20v96c24-8 56-8 80 8c24-16 56-16 80-8V20C146 10 114 10 90 26z" fill={C.blueDeep} /><path d="M86 32C66 20 40 20 20 27v78c20-5 46-4 66 7z" fill="#fff" /><path d="M94 32c20-12 46-12 66-5v78c-20-5-46-4-66 7z" fill="#fff" /><path d="M106 46q22-8 42-4M106 64q22-8 42-4M106 82q22-8 42-4" stroke={C.green} strokeWidth="6" strokeLinecap="round" fill="none" /></> },
  'english-2': { x: 90, y: 56, w: 120, size: 44, ink: '#fff', art: <path d="M32 10h116q18 0 18 18v56q0 18-18 18H82l-30 30v-30H32q-18 0-18-18V28q0-18 18-18z" fill={C.blue} /> },
}
function PrimaryToy({ id }: { id: PrimaryId }) {
  const text = ICONS[id]
  const p = PROPS[id.slice(3)]
  const wide = [...text].reduce((n, c) => n + (/[\u4e00-\u9fff]/.test(c) ? 1 : 0.58), 0)
  const size = Math.min(p.size, p.w / wide)
  return <>{p.art}<text x={p.x} y={p.y + size * 0.36} textAnchor="middle" fontSize={size} fill={p.ink}>{text}</text></>
}

export const Toy = ({ id }: { id: GameId }) => <svg className="toy" viewBox="0 0 180 140" aria-hidden="true">{id in ART ? ART[id as PreschoolId] : <PrimaryToy id={id as PrimaryId} />}</svg>

/** 小摊的棚子，颜色由科目决定 */
export const StallRoof = () => (
  <svg className="stall-roof" viewBox="0 0 240 78" preserveAspectRatio="none" aria-hidden="true"><Awning w={240} h={56} stripes={6} fill="var(--main)" inset={16} /></svg>
)
