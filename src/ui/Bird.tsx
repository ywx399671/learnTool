import { C } from './palette'

export type Mood = 'idle' | 'happy' | 'think' | 'sleep'

const WING_DOWN = 'M168 98C190 110 194 138 182 153C167 149 159 127 160 107z'
const WING_UP = 'M163 108C185 98 200 74 196 56C177 56 159 74 154 96z'

/** 吉祥物“JOJO”：戴蓝领巾的小鸡 */
export function Bird({ mood = 'idle', wave = false, className = '' }: { mood?: Mood; wave?: boolean; className?: string }) {
  const up = wave || mood === 'happy'
  const look = mood === 'think' ? { x: 3, y: -4 } : { x: 0, y: 0 }
  return (
    <svg viewBox="0 0 200 200" className={`bird bird-${mood} ${className}`} aria-hidden="true">
      <g className="bird-body">
        <path d="M80 168v20m-10 3 10-4 10 4M120 168v20m-10 3 10-4 10 4" stroke={C.orange} strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <g fill={C.red}><circle cx="86" cy="32" r="10.500" /><circle cx="103" cy="24" r="14" /><circle cx="120" cy="33" r="10" /></g>
        <path className="bird-wing-r" d={up ? WING_UP : WING_DOWN} fill={C.yellowDeep} />
        <path d="M100 32C145 32 172 72 172 114C172 154 140 172 100 172C60 172 28 154 28 114C28 72 55 32 100 32z" fill={C.yellow} />
        <path className="bird-wing-l" d="M40 98C17 110 13 138 26 153C41 149 49 127 48 107z" fill={C.yellowDeep} />
        <path d="M31 121C64 145 136 145 169 121C170 130 168 138 166 143C136 163 64 163 34 143C32 138 30 130 31 121z" fill={C.blue} />
        <path d="M82 153L100 182L118 153z" fill={C.blue} /><circle cx="100" cy="150" r="6.500" fill="#fff" />
        <g fill={C.pink}><ellipse cx="57" cy="107" rx="11" ry="8" /><ellipse cx="143" cy="107" rx="11" ry="8" /></g>
        {mood === 'sleep' || mood === 'happy' ? (
          <path
            d={mood === 'sleep' ? 'M66 88q10 9 20 0M114 88q10 9 20 0' : 'M66 90q10-12 20 0M114 90q10-12 20 0'}
            stroke={C.ink} strokeWidth="6" strokeLinecap="round" fill="none"
          />
        ) : (
          <g className="bird-eyes" transform={`translate(${look.x} ${look.y})`}>
            <g fill={C.ink}><circle cx="76" cy="88" r="8" /><circle cx="124" cy="88" r="8" /></g>
            <g fill="#fff"><circle cx="79" cy="85" r="3" /><circle cx="127" cy="85" r="3" /></g>
          </g>
        )}
        <path d={mood === 'happy' ? 'M86 100h28c0 20-28 20-28 0z' : 'M86 101q14-13 28 0q-14 19-28 0z'} fill={C.orange} stroke={C.orange} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
