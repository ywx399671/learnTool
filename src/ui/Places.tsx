import { memo, type ReactNode } from 'react'
import type { GradeId } from '../games'

/*
 * 年级页最后面的背景：单色的层叠剪影，像剪纸。每个年级一个色系，只有深浅，没有细节，不和小摊抢。
 * 景物画在 1200×220 里，左右各多画 500，大屏上不断开；竖屏只看得到中间 800。
 */
interface Place {
  /** 天上的大圆，[x, y, 半径] */
  disc: [number, number, number]
  /** 远的一层，颜色最淡 */
  back: ReactNode
  /** 近的一层 */
  front: ReactNode
}

const land = (curve: string) => <path d={`M-500 220V${curve}V220z`} />
/** 一排高低不同的圆顶：树丛、云、灌木 */
const domes = (base: number, list: [x: number, r: number][]) => list.map(([x, r]) => <path key={x} d={`M${x - r} 221V${base}a${r} ${r} 0 0 1 ${2 * r} 0V221z`} />)
const pines = (base: number, list: [x: number, h: number][]) => list.map(([x, h]) => <path key={x} d={`M${x} ${base - h}L${x + h * 0.36} 221H${x - h * 0.36}z`} strokeWidth="10" stroke="currentColor" strokeLinejoin="round" />)
const blocks = (list: [x: number, w: number, h: number][]) => list.map(([x, w, h]) => <rect key={x} x={x} y={220 - h} width={w} height={h + 1} rx="5" />)
const peaks = (list: [x: number, w: number, h: number][]) => list.map(([x, w, h]) => <path key={x} d={`M${x - w / 2} 221L${x} ${220 - h}L${x + w / 2} 221z`} strokeWidth="18" stroke="currentColor" strokeLinejoin="round" />)
const tree = (x: number, y: number, r: number) => <g key={x}><rect x={x - 4} y={y} width="8" height={221 - y} /><ellipse cx={x} cy={y - r * 0.4} rx={r * 0.78} ry={r} /></g>
const waves = (y: number, size: number) => <path d={`M-500 220V${y}${`q${size / 2}-${size * 0.34} ${size} 0t${size} 0`.repeat(Math.ceil(2200 / size / 2))}V220z`} />
const sail = (x: number, y: number, s: number) => <path key={x} d={`M${x} ${y - 78 * s}L${x + 46 * s} ${y - 12 * s}H${x}zM${x - 6 * s} ${y - 60 * s}V${y - 12 * s}H${x - 34 * s}zM${x - 46 * s} ${y - 6 * s}H${x + 54 * s}L${x + 38 * s} ${y + 16 * s}H${x - 32 * s}z`} />

const PLACES: Record<GradeId, Place> = {
  // 中班：花园里的小山坡和花
  middle: {
    disc: [330, 210, 190],
    back: land('150Q-200 90 120 140T640 120T1180 140T1700 120'),
    front: <>{domes(190, [[-330, 60], [-210, 44], [60, 54], [150, 38], [1040, 56], [1140, 40], [1380, 60], [1490, 42]])}{[[420, 128], [500, 146], [720, 138], [800, 120], [880, 148]].map(([x, y]) => <g key={x}><rect x={x - 3} y={y} width="6" height={221 - y} /><path d={`M${x - 17} ${y - 20}l9 8l8-12l8 12l9-8v16a17 17 0 0 1-34 0z`} /></g>)}{land('186Q200 160 600 184T1700 174')}</>,
  },
  // 大班：田野、谷仓和风车
  senior: {
    disc: [880, 190, 170],
    back: land('140Q-100 176 260 132T900 146T1700 110'),
    front: <><path d="M300 221V128l50-38l50 38V221z" /><path d="M420 221V112a18 18 0 0 1 36 0V221z" /><path d="M826 221l11-104h18l11 104z" /><g transform="rotate(24 846 112)"><path d="M842 54h8v116h-8zM788 108h116v8H788z" strokeWidth="6" stroke="currentColor" strokeLinejoin="round" /></g>{land('180Q100 150 500 182T1100 176T1700 160')}</>,
  },
  // 一年级：校园
  p1: {
    disc: [600, 200, 210],
    back: domes(178, [[-380, 90], [-230, 60], [-60, 80], [90, 56], [260, 84], [900, 86], [1060, 58], [1210, 80], [1390, 62], [1540, 90]]),
    front: <><path d="M350 221V146h190v-30l60-42l60 42v30h190V221z" strokeWidth="6" stroke="currentColor" strokeLinejoin="round" />{[[-120, 150, 40], [140, 146, 42], [250, 164, 32], [950, 162, 34], [1060, 146, 42], [1330, 150, 40]].map(([x, y, r]) => tree(x, y, r))}{land('196Q300 178 600 192T1700 186')}</>,
  },
  // 二年级：树林
  p2: {
    disc: [260, 170, 150],
    back: pines(214, [-460, -360, -250, -150, -40, 70, 170, 280, 390, 490, 600, 700, 810, 920, 1020, 1130, 1230, 1340, 1450, 1560, 1660].map((x, i) => [x, [128, 104, 140, 116][i % 4]])),
    front: <>{pines(220, [[-410, 84], [-200, 100], [-90, 76], [130, 104], [230, 78], [440, 92], [660, 80], [760, 102], [980, 84], [1080, 104], [1290, 82], [1400, 100], [1610, 88]])}{land('200Q300 182 600 196T1700 190')}</>,
  },
  // 三年级：海
  p3: {
    disc: [820, 190, 180],
    back: <>{waves(138, 130)}{sail(360, 128, 0.9)}{sail(980, 128, 0.7)}</>,
    front: waves(182, 96),
  },
  // 四年级：高楼
  p4: {
    disc: [420, 180, 170],
    back: blocks([[-490, 90, 96], [-390, 60, 130], [-320, 96, 108], [-210, 66, 142], [-130, 90, 100], [-30, 64, 126], [44, 90, 112], [144, 62, 146], [216, 96, 104], [322, 66, 136], [398, 90, 116], [498, 64, 148], [572, 92, 108], [674, 64, 138], [748, 90, 118], [848, 62, 150], [920, 94, 104], [1024, 66, 134], [1100, 90, 114], [1200, 62, 144], [1272, 96, 102], [1378, 66, 130], [1454, 90, 116], [1554, 64, 140], [1628, 72, 106]]),
    front: blocks([[-450, 84, 60], [-340, 62, 84], [-180, 90, 64], [-60, 62, 88], [90, 84, 66], [190, 60, 90], [290, 92, 58], [450, 62, 86], [540, 88, 62], [700, 62, 88], [790, 86, 60], [960, 62, 84], [1050, 90, 62], [1220, 62, 88], [1320, 86, 60], [1480, 62, 84], [1580, 100, 62]]),
  },
  // 五年级：高山
  p5: {
    disc: [600, 170, 190],
    back: peaks([[-340, 420, 118], [-40, 380, 140], [270, 440, 156], [640, 420, 130], [960, 460, 160], [1300, 420, 134], [1620, 400, 120]]),
    front: peaks([[-460, 300, 64], [-190, 340, 84], [110, 320, 72], [450, 380, 92], [800, 340, 74], [1130, 380, 90], [1470, 360, 76]]),
  },
  // 六年级：太空
  p6: {
    disc: [900, 150, 130],
    back: <><circle cx="290" cy="112" r="52" /><ellipse cx="290" cy="112" rx="98" ry="22" transform="rotate(-16 290 112)" fill="none" stroke="currentColor" strokeWidth="9" /><circle cx="620" cy="126" r="20" /><circle cx="-120" cy="90" r="30" /><circle cx="1260" cy="96" r="36" /><circle cx="470" cy="140" r="8" /><circle cx="740" cy="108" r="7" /><circle cx="1060" cy="140" r="9" />{land('186Q100 150 600 182T1700 160')}</>,
    front: land('204Q300 176 700 200T1700 186'),
  },
}

export const PlaceSky = memo(({ grade }: { grade: GradeId }) => {
  const [x, y, r] = PLACES[grade].disc
  return (
    <svg className="place-sky" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><circle cx={x} cy={y} r={r} /><circle cx={x} cy={y} r={r * 0.68} /></svg>
  )
})
export const PlaceLand = memo(({ grade }: { grade: GradeId }) => (
  <div className="place" aria-hidden="true">
    <svg className="place-skyline" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">
      <g className="place-back">{PLACES[grade].back}</g>
      <g className="place-front">{PLACES[grade].front}</g>
    </svg>
    <svg className="place-ground" viewBox="0 0 1200 600" preserveAspectRatio="none"><path d="M0 250Q300 180 620 260T1200 230V600H0z" /></svg>
  </div>
))
