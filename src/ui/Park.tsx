import type { ReactNode } from 'react'
import { C } from './palette'

const n = (v: number) => v.toFixed(1)
type At = { x: number; y: number; s?: number }
const at = ({ x, y, s = 1 }: At) => `translate(${x} ${y}) scale(${s})`

export function Star({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const q = i % 2 ? r * 0.48 : r
    return `${n(x + q * Math.cos(a))} ${n(y + q * Math.sin(a))}`
  })
  return <path d={`M${points.join('L')}z`} fill={fill} stroke={fill} strokeWidth={r * 0.22} strokeLinejoin="round" />
}

export const Cloud = ({ fill = '#fff', ...p }: At & { fill?: string }) => (
  <path transform={at(p)} d="M-70 20a26 26 0 0 1 4-51a42 42 0 0 1 78-12a32 32 0 0 1 52 24a20 20 0 0 1 2 39z" fill={fill} />
)

export const Tree = ({ night, ...p }: At & { night?: boolean }) => (
  <g transform={at(p)}>
    <rect x="-7" y="-40" width="14" height="44" rx="5" fill={night ? '#16263F' : C.trunk} />
    <path d="M0-150C36-150 46-100 46-74C46-44 26-30 0-30C-26-30-46-44-46-74C-46-100-36-150 0-150z" fill={night ? '#245A63' : C.green} />
    <path d="M0-34V-96M0-60l16-16M0-74l-14-14" stroke={night ? '#16263F' : C.greenDeep} strokeWidth="6" strokeLinecap="round" fill="none" />
  </g>
)

export const Flower = ({ fill, ...p }: At & { fill: string }) => (
  <g transform={at(p)}>
    <path d="M0 30V0" stroke={C.greenDeep} strokeWidth="5" strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={n(11 * Math.cos((a * Math.PI) / 180))} cy={n(11 * Math.sin((a * Math.PI) / 180))} r="8" fill={fill} />)}
    <circle r="7" fill={C.yellow} />
  </g>
)

/** 一串彩旗，两头高中间低 */
export function Bunting({ x0, y0, x1, y1, sag }: { x0: number; y0: number; x1: number; y1: number; sag: number }) {
  const colors = [C.red, C.yellow, C.blue, '#fff', C.green]
  const count = Math.round((x1 - x0) / 62)
  const on = (t: number) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)]
  return (
    <>
      <path d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * sag} ${x1} ${y1}`} stroke={C.ink} strokeWidth="4" fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const a = on((i + 0.16) / count)
        const b = on((i + 0.84) / count)
        const fill = colors[i % colors.length]
        return (
          <path key={i} d={`M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}L${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2 + 42)}z`}
            fill={fill} stroke={fill} strokeWidth="5" strokeLinejoin="round" />
        )
      })}
    </>
  )
}

/** 条纹棚檐，下沿是一排圆边 */
export function Awning({ w, h, stripes, fill, inset = 0 }: { w: number; h: number; stripes: number; fill: string; inset?: number }) {
  const k = w / stripes
  const top = (i: number) => n(inset + ((w - 2 * inset) * i) / stripes)
  return (
    <>
      {Array.from({ length: stripes }, (_, i) => (
        <path key={i} d={`M${top(i)} 0H${top(i + 1)}L${n((i + 1) * k)} ${h}a${n(k / 2)} ${n(k / 2)} 0 0 1-${n(k)} 0z`} fill={i % 2 ? '#fff' : fill} />
      ))}
    </>
  )
}

/** 乐园大门，JOJO 站在门下 */
export const Gate = ({ children }: { children?: ReactNode }) => (
  <svg className="gate-art" viewBox="0 0 388 440" role="img" aria-label="JOJO乐园">
    <ellipse cx="194" cy="404" rx="170" ry="32" fill={C.path} />
    <rect x="24" y="66" width="24" height="340" rx="8" fill={C.blueDeep} /><rect x="340" y="66" width="24" height="340" rx="8" fill={C.blueDeep} />
    <Star x={36} y={40} r={20} fill={C.yellow} /><Star x={352} y={40} r={20} fill={C.yellow} />
    <path d="M0 81Q194-31 388 81V169Q194 63 0 169z" fill={C.redDeep} />
    <path d="M0 72Q194-40 388 72V160Q194 54 0 160z" fill={C.red} />
    <path id="gate-arch" d="M16 128Q194 28 372 128" fill="none" />
    <text className="gate-text" fill="#fff" fontSize="56" letterSpacing="4" textAnchor="middle"><textPath href="#gate-arch" startOffset="50%">JOJO乐园</textPath></text>
    {children}
  </svg>
)

const Horse = ({ body, saddle, ...p }: At & { body: string; saddle: string }) => (
  <g transform={at(p)}>
    <path d="M-26 14l-10 30M-14 18l4 28M20 16l12 26M10 18l-2 30" stroke={body} strokeWidth="11" strokeLinecap="round" />
    <path d="M-36-6q-22 4-20 30" stroke={C.ink} strokeWidth="9" strokeLinecap="round" fill="none" />
    <ellipse cx="-4" cy="2" rx="38" ry="21" fill={body} />
    <path d="M12 6L22-46Q32-60 46-50L66-32Q72-18 56-16L44-20L38 4z" fill={body} stroke={body} strokeWidth="4" strokeLinejoin="round" />
    <path d="M24-52Q8-34 10-10" stroke={C.ink} strokeWidth="10" strokeLinecap="round" fill="none" />
    <path d="M30-54l2-14 10 10z" fill={body} /><circle cx="47" cy="-37" r="4" fill={C.ink} />
    <path d="M-24-17Q-6-8 10-17L6 6Q-8 14-22 6z" fill={saddle} />
  </g>
)

const Badge = ({ cy, fill, children }: { cy: number; fill: string; children: ReactNode }) => (
  <>
    <circle cx="170" cy={cy} r="62" fill="#fff" /><circle cx="170" cy={cy} r="51" fill={fill} />
    <g transform={`translate(170 ${cy})`}>{children}</g>
  </>
)

/** 积木 */
const Blocks = () => (
  <>
    <rect x="-33" y="2" width="31" height="29" rx="5" fill={C.yellow} /><rect x="2" y="2" width="31" height="29" rx="5" fill="#fff" />
    <path d="M0-34l17 30h-34z" fill={C.sky} stroke={C.sky} strokeWidth="6" strokeLinejoin="round" />
  </>
)

/** 书包 */
const Schoolbag = () => (
  <>
    <path d="M-12-24v-6q0-8 12-8t12 8v6" stroke="#fff" strokeWidth="7" fill="none" />
    <rect x="-29" y="-25" width="58" height="58" rx="15" fill={C.yellow} /><path d="M-29-3V-10q0-15 15-15h28q15 0 15 15v7q-29 14-58 0z" fill={C.red} />
    <rect x="-17" y="11" width="34" height="16" rx="5" fill="#fff" /><rect x="-5" y="-3" width="10" height="12" rx="3" fill={C.ink} />
  </>
)

/** 学前教育：旋转木马 */
export const Carousel = () => (
  <svg viewBox="0 0 340 392" aria-hidden="true">
    <ellipse cx="170" cy="372" rx="168" ry="19" fill={C.greenDeep} opacity=".35" />
    <path d="M170 40V4" stroke={C.ink} strokeWidth="6" strokeLinecap="round" /><path className="flag" d="M172 6l44 13-44 15z" fill={C.yellow} />
    <rect x="118" y="150" width="104" height="190" fill={C.yellow} /><path d="M144 150v190M196 150v190" stroke={C.yellowDeep} strokeWidth="6" />
    <path d="M58 150v190M282 150v190" stroke={C.yellowDeep} strokeWidth="9" />
    <g className="horse"><Horse x={56} y={262} s={0.86} body="#fff" saddle={C.blue} /></g>
    <g className="horse horse-late"><Horse x={270} y={282} s={0.86} body="#F7B7A8" saddle={C.green} /></g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M170 34L${10 + i * 40} 138H${50 + i * 40}z`} fill={i % 2 ? '#fff' : C.red} />)}
    <path d="M170 30L10 138H330z" fill="none" stroke={C.red} strokeWidth="6" strokeLinejoin="round" />
    <g transform="translate(6 136)"><Awning w={328} h={24} stripes={10} fill={C.redDeep} /></g>
    <path d="M10 334h320l-12 34H22z" fill={C.blue} stroke={C.blue} strokeWidth="8" strokeLinejoin="round" />
    {[52, 111, 170, 229, 288].map((x) => <circle key={x} cx={x} cy="351" r="8" fill={C.yellow} />)}
    <Badge cy={240} fill={C.red}><Blocks /></Badge>
  </svg>
)

const CABINS = [C.red, C.yellow, C.blue, '#fff', C.red, C.yellow, C.blue, '#fff']

/** 小学：摩天轮。轮子转的时候，座舱自己反着转，始终朝上 */
export const FerrisWheel = () => (
  <svg viewBox="0 0 340 392" aria-hidden="true">
    <ellipse cx="170" cy="372" rx="150" ry="19" fill={C.greenDeep} opacity=".35" />
    <path d="M170 178L76 362M170 178L264 362" stroke={C.blueDeep} strokeWidth="20" strokeLinecap="round" /><path d="M112 300H228" stroke={C.blueDeep} strokeWidth="12" />
    <g className="wheel-spin">
      <circle cx="170" cy="178" r="138" fill="none" stroke={C.blue} strokeWidth="15" /><circle cx="170" cy="178" r="92" fill="none" stroke="#fff" strokeWidth="7" />
      {CABINS.map((fill, i) => {
        const a = ((i * 45 + 22.5) * Math.PI) / 180
        const x = 170 + 138 * Math.cos(a)
        const y = 178 + 138 * Math.sin(a)
        return (
          <g key={i}>
            <path d={`M170 178L${n(x)} ${n(y)}`} stroke="#fff" strokeWidth="8" />
            <g transform={`translate(${n(x)} ${n(y)})`}>
              <g className="cabin">
                <path d="M-25 8h50v10a25 22 0 0 1-50 0zM-27-4a27 24 0 0 1 54 0z" fill={fill} /><path d="M-21-4v12M21-4v12" stroke={C.ink} strokeWidth="5" /><circle r="8" fill={C.ink} />
              </g>
            </g>
          </g>
        )
      })}
    </g>
    <rect x="44" y="350" width="252" height="26" rx="10" fill={C.yellow} />
    <Badge cy={178} fill={C.blue}><Schoolbag /></Badge>
  </svg>
)
