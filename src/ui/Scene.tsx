import { memo } from 'react'

/** 固定种子的随机数：草叶、木纹每次画出来都一样 */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const n = (v: number) => v.toFixed(1)

/** 一片草叶合成一条路径，几百根也只算一个图形 */
function blades(seed: number, count: number, top: (x: number) => number, depth: number, height: number) {
  const r = seeded(seed)
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = r() * 1240 - 20
    const t = r()
    const y = top(x) + t * depth
    const h = height * (0.5 + t * 0.7) * (0.7 + r() * 0.6)
    const lean = (r() - 0.5) * h * 0.8
    const w = h * 0.09
    d += `M${n(x - w)} ${n(y)}Q${n(x)} ${n(y - h * 0.6)} ${n(x + lean)} ${n(y - h)}Q${n(x + w)} ${n(y - h * 0.5)} ${n(x + w)} ${n(y)}z`
  }
  return d
}

const nearTop = (x: number) => 690 - Math.sin((x / 1200) * Math.PI * 2) * 22
const GRASS_BACK = blades(3, 260, (x) => nearTop(x) + 4, 50, 22)
const GRASS_DARK = blades(7, 260, (x) => nearTop(x) + 30, 110, 40)
const GRASS_LIGHT = blades(11, 220, (x) => nearTop(x) + 36, 110, 36)

const FLOWERS = (() => {
  const r = seeded(21)
  return Array.from({ length: 24 }, (_, i) => {
    const x = r() * 1180 + 10
    const t = r()
    return { x, y: nearTop(x) + 24 + t * 70, s: 0.55 + t * 0.6, fill: ['#fff', '#FFE27A', '#F7B6CF'][i % 3] }
  })
})()

/** 远处的树丛：一串高低不同的圆冠 */
const treeLine = (seed: number, y: (x: number) => number, size: number) => {
  const r = seeded(seed)
  let d = ''
  for (let x = -20; x < 1230; x += size * (0.7 + r() * 0.8)) {
    if (r() < 0.25) { x += size * 3 * r(); continue }
    const w = size * (0.6 + r() * 0.5)
    const h = w * (0.9 + r() * 0.5)
    d += `M${n(x - w)} ${n(y(x) + 8)}a${n(w)} ${n(h)} 0 0 1 ${n(w * 2)} 0z`
  }
  return d
}
/** 中景山坡的上沿，和下面 hill-mid 的路径一致 */
const midTop = (x: number) => {
  const [t, a, b, c] = x < 620 ? [x / 620, 440, 390, 440] : [(x - 620) / 580, 440, 490, 420]
  return a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t * t
}
const TREES = treeLine(5, (x) => midTop(x) + 4, 19)

const DAY = {
  sky: ['#4FA6DE', '#A6DAF3', '#EAF7F4'], far: ['#A9CFC0', '#8FC29A'], tree: '#79AE8B',
  mid: ['#A5D37C', '#6DB256'], near: ['#74BD4C', '#2F7D32'], back: '#6DB548', dark: '#2E7A31', light: '#93D25E',
}
const NIGHT = {
  sky: ['#0B1436', '#1D2F62', '#45598C'], far: ['#33507A', '#29445F'], tree: '#1F3A50',
  mid: ['#24505A', '#173A3F'], near: ['#1C4A45', '#0C2526'], back: '#1C4B45', dark: '#0B2A29', light: '#2C6457',
}

function Clouds() {
  return (
    <g fill="url(#cloud)">
      <g>
        <ellipse cx="190" cy="216" rx="96" ry="26" /><circle cx="150" cy="190" r="36" /><circle cx="198" cy="170" r="48" /><circle cx="246" cy="194" r="34" />
      </g>
      <g transform="translate(560 -28) scale(.9)">
        <ellipse cx="190" cy="216" rx="110" ry="22" /><circle cx="136" cy="196" r="28" /><circle cx="180" cy="180" r="40" /><circle cx="236" cy="186" r="38" /><circle cx="272" cy="204" r="22" />
      </g>
      <g transform="translate(420 190) scale(.46)" opacity=".8">
        <ellipse cx="190" cy="216" rx="110" ry="22" /><circle cx="150" cy="192" r="32" /><circle cx="210" cy="182" r="40" />
      </g>
    </g>
  )
}

function Moon() {
  const r = seeded(9)
  return (
    <>
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={n(r() * 1200)} cy={n(r() * 380)} r={n(0.8 + r() * r() * 3)} fill="#FFF6D8" opacity={n(0.35 + r() * 0.65)} />
      ))}
      <circle cx="960" cy="170" r="210" fill="url(#moonglow)" />
      <circle cx="960" cy="170" r="66" fill="url(#moon)" />
      <g fill="#C9B98A" opacity=".4">
        <circle cx="938" cy="150" r="13" /><circle cx="982" cy="186" r="17" /><circle cx="950" cy="200" r="8" /><circle cx="988" cy="142" r="7" /><circle cx="926" cy="182" r="6" />
      </g>
    </>
  )
}

/** 首页、开始页、休息页、火车关共用的草地：远处发灰发蓝，近处有草叶 */
export const Meadow = memo(function Meadow({ night = false, raised = false }: { night?: boolean; raised?: boolean }) {
  const c = night ? NIGHT : DAY
  const stops = (list: string[]) => list.map((color, i) => <stop key={i} offset={i / (list.length - 1)} stopColor={color} />)
  return (
    <svg className="meadow" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">{stops(c.sky)}</linearGradient>
        <linearGradient id="hill-far" x2="0" y2="1">{stops(c.far)}</linearGradient>
        <linearGradient id="hill-mid" x2="0" y2="1">{stops(c.mid)}</linearGradient>
        <linearGradient id="hill-near" x2="0" y2="1">{stops(c.near)}</linearGradient>
        <linearGradient id="cloud" gradientUnits="userSpaceOnUse" x1="0" y1="130" x2="0" y2="240"><stop offset=".35" stopColor="#fff" /><stop offset="1" stopColor="#D3E6F2" /></linearGradient>
        <linearGradient id="haze" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor={night ? '#7C93C4' : '#fff'} stopOpacity={night ? 0.25 : 0.55} />
        </linearGradient>
        <radialGradient id="sunglow">
          <stop offset="0" stopColor="#FFFDF0" /><stop offset=".2" stopColor="#FFF3B8" /><stop offset=".28" stopColor="#FFF6D0" stopOpacity=".5" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonglow"><stop offset=".25" stopColor="#FFF0B8" stopOpacity=".4" /><stop offset="1" stopColor="#FFF0B8" stopOpacity="0" /></radialGradient>
        <radialGradient id="moon" cx=".38" cy=".35" r=".75"><stop offset="0" stopColor="#FFFBE6" /><stop offset=".7" stopColor="#F3E3AE" /><stop offset="1" stopColor="#C6B279" /></radialGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#sky)" />
      {night ? <Moon /> : <><circle cx="1010" cy="190" r="250" fill="url(#sunglow)" /><Clouds /></>}
      <path d="M0 400q180-90 380-30t360-50 460 50v140H0z" fill="url(#hill-far)" />
      <rect y="330" width="1200" height="130" fill="url(#haze)" />
      {raised && <rect y="560" width="1200" height="240" fill={c.mid[1]} />}
      <g transform={raised ? 'translate(0 -100)' : undefined}>
        <path d={TREES} fill={c.tree} />
        <path d="M0 440q300-50 620 0t580-20v320H0z" fill="url(#hill-mid)" />
        <path d="M0 560q340-70 640 0t560-20v60q-260-50-560 0t-640-10z" fill={c.light} opacity=".22" />
      </g>
      <path d="M0 690q300-60 600 0t600 0v110H0z" fill="url(#hill-near)" />
      <path d={GRASS_BACK} fill={c.back} />
      <path d={GRASS_DARK} fill={c.dark} opacity=".75" />
      <path d={GRASS_LIGHT} fill={c.light} opacity=".7" />
      {!night && FLOWERS.map((f, i) => (
        <g key={i} transform={`translate(${n(f.x)} ${n(f.y)}) scale(${n(f.s)})`}>
          <path d="M0 0q2 14-1 26" stroke="#2E7A31" strokeWidth="2.500" fill="none" />
          <g fill={f.fill}><circle cx="-6" cy="-1" r="5" /><circle cx="6" cy="-1" r="5" /><circle cy="-6.500" r="5" /><circle cx="-3.500" cy="5" r="5" /><circle cx="3.500" cy="5" r="5" /></g>
          <circle r="3.800" fill="#F0A21C" />
        </g>
      ))}
    </svg>
  )
})

interface Plank { y: number; h: number; tone: number; grain: string; joints: number[] }

/** 横向木板，越靠近眼前越宽 */
function planks(seed: number, top: number, first: number, grow: number): Plank[] {
  const r = seeded(seed)
  const list: Plank[] = []
  for (let y = top, h = first; y < 800; y += h, h *= grow) {
    let grain = ''
    const lines = Math.round(3 + h / 12)
    for (let i = 0; i < lines; i++) {
      const gy = y + ((i + 0.3 + r() * 0.5) / lines) * h
      const x = r() * 700 - 100
      const w = 300 + r() * 700
      const a = (r() - 0.5) * h * 0.16
      grain += `M${n(x)} ${n(gy)}q${n(w / 4)} ${n(a)} ${n(w / 2)} 0t${n(w / 2)} ${n(a / 2)}`
    }
    list.push({ y, h, tone: r(), grain, joints: [r() * 1200] })
  }
  return list
}
const TABLE = planks(31, 240, 40, 1.27)
const FLOOR = planks(47, 500, 24, 1.3)

function Wood({ list, light, dark, joints }: { list: Plank[]; light: string; dark: string; joints?: boolean }) {
  return (
    <>
      {list.map((p, i) => (
        <g key={i}>
          <rect y={p.y} width="1200" height={p.h + 1} fill={light} />
          <rect y={p.y} width="1200" height={p.h + 1} fill={dark} opacity={p.tone * 0.22} />
          <path d={p.grain} fill="none" stroke={dark} strokeWidth={1 + p.h / 60} opacity=".28" />
          <rect y={p.y + p.h - 1.5} width="1200" height={1.5 + p.h / 50} fill={dark} opacity=".75" />
          <rect y={p.y} width="1200" height={1 + p.h / 60} fill="#fff" opacity=".3" />
          {joints && p.joints.map((x) => <rect key={x} x={x} y={p.y} width="2" height={p.h} fill={dark} opacity=".6" />)}
        </g>
      ))}
    </>
  )
}

/** 数一数：花园里的木桌。背景虚化，注意力留在桌上的东西 */
const GardenTable = memo(function GardenTable() {
  const r = seeded(13)
  return (
    <svg className="meadow" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="garden" x2="0" y2="1"><stop offset="0" stopColor="#CBE9F2" /><stop offset=".5" stopColor="#DDEFC6" /><stop offset="1" stopColor="#8DBF69" /></linearGradient>
        <radialGradient id="bokeh"><stop offset=".6" stopColor="#fff" stopOpacity=".34" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="bush"><stop offset="0" stopColor="#6FAE57" stopOpacity=".75" /><stop offset="1" stopColor="#6FAE57" stopOpacity="0" /></radialGradient>
        <radialGradient id="table-light" cx=".5" cy=".15" r=".9"><stop offset="0" stopColor="#FFF6DC" stopOpacity=".6" /><stop offset=".6" stopColor="#FFF6DC" stopOpacity=".12" /><stop offset="1" stopColor="#6B3F17" stopOpacity=".2" /></radialGradient>
      </defs>
      <rect width="1200" height="250" fill="url(#garden)" />
      {[60, 230, 420, 640, 830, 1010, 1160].map((x, i) => <ellipse key={x} cx={x} cy={225 - (i % 3) * 18} rx="150" ry="95" fill="url(#bush)" />)}
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={n(r() * 1200)} cy={n(r() * 215)} r={n(14 + r() * 34)} fill="url(#bokeh)" />)}
      <Wood list={TABLE} light="#E9C48F" dark="#8A5426" />
      <rect y="240" width="1200" height="560" fill="url(#table-light)" />
    </svg>
  )
})

/** 形状颜色：阳光照进来的游戏室 */
const Playroom = memo(function Playroom() {
  return (
    <svg className="meadow" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x2="1" y2="1"><stop offset="0" stopColor="#FFF3E4" /><stop offset="1" stopColor="#EFCDB6" /></linearGradient>
        <linearGradient id="beam" x2="1" y2="1"><stop offset="0" stopColor="#FFFBE8" stopOpacity=".85" /><stop offset="1" stopColor="#FFFBE8" stopOpacity=".1" /></linearGradient>
        <linearGradient id="floor-shade" x2="0" y2="1"><stop offset="0" stopColor="#5E3417" stopOpacity=".4" /><stop offset=".2" stopColor="#5E3417" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#wall)" />
      <g fill="url(#beam)">
        <path d="M120 40h150l70 180H190zM290 40h150l70 180H360zM198 240h150l70 180H268zM368 240h150l70 180H438z" />
      </g>
      <Wood list={FLOOR} light="#D9A872" dark="#7C4A22" joints />
      <path d="M430 500h330l210 300H560z" fill="url(#beam)" opacity=".45" />
      <rect y="500" width="1200" height="300" fill="url(#floor-shade)" />
      <rect y="474" width="1200" height="28" fill="#FFF9F1" /><rect y="498" width="1200" height="5" fill="#A87F62" opacity=".6" />
    </svg>
  )
})

/** 听音找图：柔和的房间墙面，不放别的东西，免得分心 */
const QuietRoom = memo(function QuietRoom() {
  return (
    <svg className="meadow" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <radialGradient id="lamp" cx=".5" cy=".3" r=".85"><stop offset="0" stopColor="#F6F0FF" /><stop offset=".55" stopColor="#D9CBF3" /><stop offset="1" stopColor="#A993D2" /></radialGradient>
        <linearGradient id="stripe"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#lamp)" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100} width="50" height="800" fill="url(#stripe)" />)}
    </svg>
  )
})

/** 找规律：草地抬高一些，铁轨整条都落在草地上 */
const Railway = () => <Meadow raised />

export const BACKDROPS = { table: GardenTable, playroom: Playroom, quiet: QuietRoom, railway: Railway, meadow: Meadow }

/** 地面上的柔和投影 */
const Ground = ({ id, rx = 84, cx = 100 }: { id: string; rx?: number; cx?: number }) => (
  <>
    <radialGradient id={id}><stop offset="0" stopColor="#12330F" stopOpacity=".5" /><stop offset="1" stopColor="#12330F" stopOpacity="0" /></radialGradient>
    <ellipse cx={cx} cy="189" rx={rx} ry="11" fill={`url(#${id})`} />
  </>
)

const LEAVES = (() => {
  const r = seeded(17)
  const make = (count: number, ox: number, oy: number, rx: number, ry: number) => {
    let d = ''
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2
      const q = Math.sqrt(r())
      const x = ox + Math.cos(a) * q * rx
      const y = oy + Math.sin(a) * q * ry
      const t = r() * Math.PI
      const dx = Math.cos(t) * 5.5
      const dy = Math.sin(t) * 5.5
      d += `M${n(x - dx)} ${n(y - dy)}Q${n(x - dy * 0.7)} ${n(y + dx * 0.7)} ${n(x + dx)} ${n(y + dy)}Q${n(x + dy * 0.7)} ${n(y - dx * 0.7)} ${n(x - dx)} ${n(y - dy)}z`
    }
    return d
  }
  return { dark: make(110, 104, 78, 72, 48), light: make(120, 88, 52, 62, 38) }
})()

const Apple = ({ x, y, r = 13 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 13})`}>
    <path d="M0-10q1-6 5-8" stroke="#5B3A1C" strokeWidth="2.500" strokeLinecap="round" fill="none" />
    <path d="M0-10c5-4 14-2 14 8S6 14 0 12c-6 2-14-4-14-14s9-12 14-8z" fill="url(#apple)" />
    <ellipse cx="-5" cy="-4" rx="3" ry="4.500" fill="#fff" opacity=".6" transform="rotate(24 -5 -4)" />
  </g>
)

const CROWN = 'M100 8c26 0 40 14 44 30 24 0 40 18 36 42-2 26-26 42-50 40-14 10-46 10-60 0-26 2-48-16-50-42-2-22 14-40 36-40 6-18 20-30 44-30z'

export const AppleTree = () => (
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="trunk"><stop offset="0" stopColor="#A9754A" /><stop offset=".45" stopColor="#8A5A34" /><stop offset="1" stopColor="#53321A" /></linearGradient>
      <radialGradient id="crown" cx=".36" cy=".26" r=".8"><stop offset="0" stopColor="#8FD25C" /><stop offset=".5" stopColor="#469F3F" /><stop offset="1" stopColor="#1D5F2B" /></radialGradient>
      <clipPath id="crown-clip"><path d={CROWN} /></clipPath>
      <radialGradient id="apple" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#FF8264" /><stop offset=".45" stopColor="#E0301F" /><stop offset="1" stopColor="#8E130E" /></radialGradient>
    </defs>
    <Ground id="g-tree" />
    <path d="M86 100h28c-2 34 0 62 14 88-12-5-18-5-26 1-10-6-20-6-30-1 14-26 16-54 14-88z" fill="url(#trunk)" />
    <path d="M94 128q3 26-3 50M104 124q-1 28 5 54" stroke="#4A2C15" strokeWidth="1.500" fill="none" opacity=".5" />
    <path d={CROWN} fill="url(#crown)" />
    <g clipPath="url(#crown-clip)"><path d={LEAVES.dark} fill="#1F6A2C" opacity=".55" /><path d={LEAVES.light} fill="#A6E070" opacity=".6" /></g>
    <Apple x={62} y={66} /><Apple x={104} y={40} /><Apple x={142} y={72} /><Apple x={98} y={92} /><Apple x={154} y={180} r={12} />
  </svg>
)

/** 有正面、顶面和侧面的木积木 */
const Cube = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: [string, string, string, string] }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d={`M0 0l14-13h${w}l-14 13z`} fill={c[0]} stroke={c[0]} strokeWidth="2" />
    <path d={`M${w} 0l14-13v${h}l-14 13z`} fill={c[3]} stroke={c[3]} strokeWidth="2" />
    <rect width={w} height={h} rx="3" fill={c[2]} /><rect width={w} height={h} rx="3" fill="url(#face)" />
    <path d={`M3 2h${w - 6}`} stroke={c[1]} strokeWidth="2.500" strokeLinecap="round" />
  </g>
)

export const Blocks = () => (
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="face" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".32" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient>
      <linearGradient id="cone" ><stop offset="0" stopColor="#B78AE6" /><stop offset=".6" stopColor="#8553BE" /><stop offset="1" stopColor="#56308A" /></linearGradient>
    </defs>
    <Ground id="g-blocks" rx={96} />
    <Cube x={14} y={122} w={72} h={66} c={['#7DB4F0', '#A9CEF7', '#2B78D4', '#174F96']} />
    <Cube x={102} y={122} w={72} h={66} c={['#F58A78', '#FBB2A5', '#E5432F', '#9E2415']} />
    <circle cx="138" cy="155" r="19" fill="#FFF7EC" /><path d="M119 155a19 19 0 0 1 38 0 19 17 0 0 0-38 0z" fill="#000" opacity=".16" />
    <path d="M50 135l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#FFF7EC" />
    <Cube x={54} y={68} w={80} h={43} c={['#FFE08A', '#FFEDB8', '#FFC21A', '#C28705']} />
    <path d="M100 10l40 46q-6 9-42 9t-38-9z" fill="url(#cone)" /><path d="M96 20 74 54" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".4" />
  </svg>
)

const Knob = ({ x, y, r, id }: { x: number; y: number; r: number; id: string }) => (
  <g><circle cx={x} cy={y + 2.5} r={r + 0.5} fill="#000" opacity=".3" /><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /><path d={`M${x} ${y - r + 2}v${r * 0.6}`} stroke="#24384A" strokeWidth="2.500" strokeLinecap="round" /></g>
)

export const Radio = () => (
  <svg viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="case" x2="0" y2="1"><stop offset="0" stopColor="#B78BE4" /><stop offset=".2" stopColor="#8D5BC6" /><stop offset="1" stopColor="#55308A" /></linearGradient>
      <linearGradient id="metal"><stop offset="0" stopColor="#F5F8FA" /><stop offset=".5" stopColor="#A9B6C0" /><stop offset="1" stopColor="#5D6B77" /></linearGradient>
      <radialGradient id="speaker"><stop offset="0" stopColor="#3B4858" /><stop offset=".3" stopColor="#1E2833" /><stop offset=".85" stopColor="#39465A" /><stop offset="1" stopColor="#141B24" /></radialGradient>
      <radialGradient id="k1" cx=".35" cy=".3"><stop offset="0" stopColor="#FFE79A" /><stop offset="1" stopColor="#E09B07" /></radialGradient>
      <radialGradient id="k2" cx=".35" cy=".3"><stop offset="0" stopColor="#FFB9A2" /><stop offset="1" stopColor="#E0522D" /></radialGradient>
      <linearGradient id="dial" x2="0" y2="1"><stop offset="0" stopColor="#E9C667" /><stop offset=".3" stopColor="#FFF2BF" /><stop offset="1" stopColor="#FFE08A" /></linearGradient>
      <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.500" fill="#8593A6" /></pattern>
    </defs>
    <Ground id="g-radio" rx={98} />
    <path d="M58 72 34 16" stroke="#7E8C98" strokeWidth="5" strokeLinecap="round" /><path d="M57 72 33 16" stroke="#E3E9ED" strokeWidth="1.500" /><circle cx="34" cy="14" r="8" fill="url(#k2)" />
    <path d="M50 76V58q50-30 100 0v18" fill="none" stroke="url(#metal)" strokeWidth="9" strokeLinecap="round" />
    <rect x="16" y="72" width="168" height="116" rx="24" fill="url(#case)" />
    <rect x="19" y="75" width="162" height="110" rx="21" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
    <circle cx="72" cy="130" r="42" fill="url(#metal)" /><circle cx="72" cy="130" r="37" fill="url(#speaker)" /><circle cx="72" cy="130" r="34" fill="url(#mesh)" />
    <path d="M42 112a35 35 0 0 1 52-9" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".3" />
    <rect x="122" y="94" width="48" height="27" rx="6" fill="#40236B" /><rect x="124" y="96" width="44" height="23" rx="4" fill="url(#dial)" />
    <path d="M130 108v6m7-6v6m7-6v6m7-6v6m7-6v6" stroke="#7A5A1C" strokeWidth="1.500" /><path d="M149 98v19" stroke="#E5432F" strokeWidth="2" />
    <Knob x={134} y={148} r={12} id="k1" /><Knob x={162} y={148} r={12} id="k2" />
  </svg>
)

/** 火车零件的渐变，首页小火车和找规律关的车头共用 */
const TrainPaint = () => (
  <defs>
    <linearGradient id="boiler" x2="0" y2="1"><stop offset="0" stopColor="#C8301D" /><stop offset=".22" stopColor="#FF9A85" /><stop offset=".45" stopColor="#E5432F" /><stop offset="1" stopColor="#87190D" /></linearGradient>
    <linearGradient id="cab"><stop offset="0" stopColor="#DE4431" /><stop offset="1" stopColor="#9C2114" /></linearGradient>
    <linearGradient id="iron"><stop offset="0" stopColor="#1B2731" /><stop offset=".35" stopColor="#74889A" /><stop offset="1" stopColor="#17212A" /></linearGradient>
    <linearGradient id="glass" x2="1" y2="1"><stop offset="0" stopColor="#F4FCFF" /><stop offset=".5" stopColor="#A5D6EC" /><stop offset="1" stopColor="#6FAFCE" /></linearGradient>
    <linearGradient id="wagon" x2="0" y2="1"><stop offset="0" stopColor="#6FB0F2" /><stop offset=".25" stopColor="#2B78D4" /><stop offset="1" stopColor="#164C92" /></linearGradient>
    <radialGradient id="brass" cx=".35" cy=".3"><stop offset="0" stopColor="#FFF0B0" /><stop offset=".6" stopColor="#F2B62B" /><stop offset="1" stopColor="#A66C08" /></radialGradient>
    <radialGradient id="ball-y" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#FFF0AE" /><stop offset=".5" stopColor="#FFC21A" /><stop offset="1" stopColor="#B97C00" /></radialGradient>
    <radialGradient id="ball-g" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#A5E89F" /><stop offset=".5" stopColor="#3DA548" /><stop offset="1" stopColor="#1A5F26" /></radialGradient>
    <radialGradient id="steam" cx=".4" cy=".35"><stop offset=".2" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#E4EDF2" stopOpacity=".35" /></radialGradient>
  </defs>
)

const Wheel = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 16})`}>
    <circle r="16" fill="#18222B" /><circle r="14.500" fill="none" stroke="#7E909F" strokeWidth="1.800" /><circle r="11" fill="#34434F" />
    <path d="M0-11V11M-11 0H11M-8-8 8 8M-8 8 8-8" stroke="#8FA1AF" strokeWidth="2" /><circle r="5" fill="url(#brass)" />
  </g>
)

/** 车头，画在 100×100 的范围里 */
export const Engine = () => (
  <svg className="engine" viewBox="0 0 100 100" aria-hidden="true">
    <TrainPaint />
    <path d="M25 20h13l-2 24h-9z" fill="url(#iron)" /><rect x="21" y="14" width="21" height="8" rx="3" fill="url(#iron)" />
    <rect x="8" y="40" width="52" height="38" rx="12" fill="url(#boiler)" /><path d="M20 40v38M46 40v38" stroke="#F2B62B" strokeWidth="2.500" />
    <path d="M52 22h40v56H52z" fill="url(#cab)" /><rect x="59" y="30" width="26" height="22" rx="4" fill="#5E110A" /><rect x="60.500" y="31.500" width="23" height="19" rx="3" fill="url(#glass)" />
    <rect x="46" y="14" width="52" height="10" rx="5" fill="url(#iron)" transform="rotate(.01)" />
    <circle cx="10" cy="54" r="6" fill="url(#brass)" /><rect x="6" y="76" width="88" height="6" rx="2" fill="#1D2932" />
    <Wheel x={28} y={83} r={14} /><Wheel x={72} y={83} r={14} /><path d="M28 86h44" stroke="#B9C6CF" strokeWidth="3.500" strokeLinecap="round" />
  </svg>
)

export const Train = () => (
  <svg viewBox="0 0 220 200" aria-hidden="true">
    <TrainPaint />
    <Ground id="g-train" rx={108} cx={110} />
    <path d="M8 190h204" stroke="#5F4127" strokeWidth="7" strokeDasharray="12 8" /><path d="M4 184.500h212" stroke="#8C9AA5" strokeWidth="3.500" strokeLinecap="round" />
    <circle cx="44" cy="54" r="13" fill="url(#steam)" /><circle cx="62" cy="34" r="17" fill="url(#steam)" /><circle cx="88" cy="18" r="13" fill="url(#steam)" opacity=".7" />
    <path d="M33 78h17l-3 26H36z" fill="url(#iron)" /><rect x="29" y="72" width="25" height="9" rx="3" fill="url(#iron)" />
    <rect x="14" y="100" width="66" height="58" rx="16" fill="url(#boiler)" /><path d="M30 100v58M60 100v58" stroke="#F2B62B" strokeWidth="3" />
    <path d="M70 76h48v84H70z" fill="url(#cab)" /><rect x="78" y="86" width="32" height="30" rx="5" fill="#5E110A" /><rect x="80" y="88" width="28" height="26" rx="4" fill="url(#glass)" />
    <rect x="62" y="66" width="64" height="12" rx="6" fill="url(#iron)" /><circle cx="17" cy="122" r="7" fill="url(#brass)" />
    <path d="M116 156h22" stroke="#1D2932" strokeWidth="6" />
    <circle cx="155" cy="102" r="15" fill="url(#ball-y)" /><circle cx="186" cy="102" r="15" fill="url(#ball-g)" />
    <rect x="134" y="110" width="74" height="50" rx="6" fill="url(#wagon)" /><path d="M136 124h70M136 142h70" stroke="#103C75" strokeWidth="1.500" opacity=".6" />
    <Wheel x={38} y={168} r={16} /><Wheel x={96} y={168} r={16} /><Wheel x={152} y={169} r={14} /><Wheel x={192} y={169} r={14} />
    <path d="M38 171h58" stroke="#B9C6CF" strokeWidth="4" strokeLinecap="round" />
  </svg>
)

const BALLOONS = {
  5: { a: '#FF8A5C', b: '#E5432F', c: '#A92A18', stripe: '#FFD95A' },
  6: { a: '#6DB7F5', b: '#2B78D4', c: '#164C92', stripe: '#B9F0C0' },
}

/** 首页的热气球，球面上是年龄 */
export const Balloon = ({ number }: { number: 5 | 6 }) => {
  const c = BALLOONS[number]
  const id = `balloon-${number}`
  return (
    <svg viewBox="0 0 240 320" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".36" cy=".26" r=".85"><stop offset="0" stopColor={c.a} /><stop offset=".55" stopColor={c.b} /><stop offset="1" stopColor={c.c} /></radialGradient>
        <linearGradient id={`${id}-basket`} x2="0" y2="1"><stop offset="0" stopColor="#E3B273" /><stop offset="1" stopColor="#8F5A28" /></linearGradient>
        <clipPath id={`${id}-clip`}><path d="M120 8c62 0 108 44 108 102 0 50-40 82-72 112H84C52 192 12 160 12 110 12 52 58 8 120 8z" /></clipPath>
      </defs>
      <path d="M88 222 98 268M152 222l-10 46M108 224l4 44M132 224l-4 44" stroke="#7A4A22" strokeWidth="4" />
      <path d="M120 8c62 0 108 44 108 102 0 50-40 82-72 112H84C52 192 12 160 12 110 12 52 58 8 120 8z" fill={`url(#${id})`} />
      <g clipPath={`url(#${id}-clip)`} fill={c.stripe} opacity=".85">
        <path d="M120 0C60 20 44 80 52 130s28 80 40 100H66C40 200-6 160 0 100S60 0 120 0zM120 0c60 20 76 80 68 130s-28 80-40 100h26c26-30 72-70 66-130S180 0 120 0z" opacity=".55" />
      </g>
      <path d="M50 66c10-24 30-38 50-42" stroke="#fff" strokeWidth="11" strokeLinecap="round" fill="none" opacity=".55" />
      <text x="120" y="156" textAnchor="middle" fontSize="128" fontWeight="800" fill="#fff" stroke={c.c} strokeWidth="9" paintOrder="stroke" strokeLinejoin="round">{number}</text>
      <path d="M82 220h76l-4 12H86z" fill={c.c} />
      <path d="M90 266h60l-6 44q-1 6-8 6h-32q-7 0-8-6z" fill={`url(#${id}-basket)`} /><rect x="86" y="260" width="68" height="13" rx="6" fill="#C98A4E" />
      <path d="M94 284h52M96 298h48" stroke="#6E4320" strokeWidth="3" opacity=".6" />
    </svg>
  )
}
