import { memo } from 'react'
import type { SubjectId } from '../games'
import { Bunting, Cloud, Flower, Star, Tree } from './Park'
import { C } from './palette'

const DAY = { sky: C.sky, glow: C.glow, far: C.hillFar, mid: C.hillMid, near: C.grass }
const NIGHT = { sky: '#23395B', glow: '#2B4569', far: '#2E5270', mid: '#285A68', near: '#1F4A57' }
const STARS = [[90, 90, 9], [230, 190, 6], [340, 70, 7], [470, 150, 5], [600, 60, 8], [720, 180, 6], [1120, 280, 7], [820, 90, 5], [1090, 70, 6], [150, 300, 6]]

/** 乐园外景：远山、草地、树。开始页、首页、年龄页、休息页和户外的游戏共用 */
export const Meadow = memo(function Meadow({ night = false, flags = false, low = false }: { night?: boolean; flags?: boolean; low?: boolean }) {
  const c = night ? NIGHT : DAY
  return (
    <svg className="meadow" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect y="-900" width="1200" height="1700" fill={c.sky} />
      <circle cx="600" cy="340" r="330" fill={c.glow} />
      {night ? (
        <>
          {STARS.map(([x, y, r]) => <Star key={x} x={x} y={y} r={r} fill="#FFE9AE" />)}
          <path transform="translate(-20 -14) scale(.86)" d="M960 80a76 76 0 1 0 74 98a62 62 0 0 1-74-98z" fill={C.yellow} />
        </>
      ) : <><Cloud x={190} y={200} s={1.1} /><Cloud x={1010} y={160} s={0.9} /></>}
      <path d="M0 440Q200 330 420 430T840 410T1200 420V800H0z" fill={c.far} />
      <path d="M0 540Q270 440 550 510T1200 490V800H0z" fill={c.mid} />
      {!low && <><Tree x={70} y={560} s={1.05} night={night} /><Tree x={372} y={506} s={0.72} night={night} /><Tree x={842} y={504} s={0.72} night={night} /><Tree x={1140} y={560} s={1.05} night={night} /></>}
      <path d="M0 610Q300 552 600 588T1200 604V800H0z" fill={c.near} />
      {!night && <><Flower x={70} y={738} s={1.1} fill="#fff" /><Flower x={118} y={758} fill={C.red} s={0.9} /><Flower x={1090} y={744} s={1.1} fill="#fff" /><Flower x={352} y={762} fill={C.yellow} s={0.9} /><Flower x={866} y={760} fill={C.red} /></>}
      {flags && <Bunting x0={-10} y0={22} x1={1210} y1={22} sag={48} />}
    </svg>
  )
})

/** 室内游戏的摊位：一面墙、一张台面，颜色跟着科目走 */
export const Booth = memo(function Booth({ subject }: { subject: SubjectId }) {
  return (
    <div className={`booth tone-${subject}`} aria-hidden="true">
      <svg className="booth-flags" viewBox="0 0 372 60"><Bunting x0={-20} y0={-12} x1={360} y1={-12} sag={16} /></svg>
      <svg className="booth-flags is-right" viewBox="0 0 372 60"><Bunting x0={12} y0={-12} x1={392} y1={-12} sag={16} /></svg>
    </div>
  )
})

const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => <><circle cx={x} cy={y} r={r} fill={C.ink} /><circle cx={x} cy={y} r={r * 0.36} fill="#fff" /></>

/** 找规律的车头，画在 100×100 的范围里 */
export const Engine = () => (
  <svg className="engine" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M22 40l-5-22h24l-5 22z" fill={C.ink} />
    <path d="M52 22h40v56H18q-12 0-12-12V52q0-12 12-12h34z" fill={C.red} />
    <rect x="46" y="12" width="52" height="12" rx="6" fill={C.ink} /><rect x="62" y="32" width="20" height="20" rx="4" fill="#fff" />
    <circle cx="16" cy="54" r="5" fill={C.yellow} />
    <Wheel x={28} y={83} r={14} /><Wheel x={74} y={81} r={16} />
  </svg>
)
