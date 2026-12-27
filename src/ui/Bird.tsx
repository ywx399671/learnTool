export type Mood = 'idle' | 'happy' | 'think' | 'sleep'

/** 绒毛：沿身体边缘和肚皮的短弧线 */
const FLUFF = (() => {
  let edge = ''
  const at = (a: number, k: number) => `${(100 + Math.cos(a) * 74 * k).toFixed(1)} ${(108 + Math.sin(a) * 76 * k).toFixed(1)}`
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2
    edge += `M${at(a, 0.95)}Q${at(a + 0.02, 1.02)} ${at(a + 0.09, 1.02 + ((i * 7) % 5) * 0.006)}Q${at(a + 0.08, 1)} ${at(a + 0.11, 0.95)}z`
  }
  let down = ''
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 6 - Math.abs(row - 1); i++) {
      const x = 100 + (i - (5 - Math.abs(row - 1)) / 2) * 15
      down += `M${x - 4} ${116 + row * 12}q4 6 8 0`
    }
  }
  return { edge, down }
})()

/** 吉祥物“JOJO” */
export function Bird({ mood = 'idle', className = '' }: { mood?: Mood; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={`bird bird-${mood} ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id="bird-coat" cx=".38" cy=".28" r=".78"><stop offset="0" stopColor="#FFEB9C" /><stop offset=".45" stopColor="#FFCB3F" /><stop offset="1" stopColor="#E08E12" /></radialGradient>
        <radialGradient id="bird-belly" cx=".45" cy=".3" r=".7"><stop offset="0" stopColor="#FFFBEA" /><stop offset=".6" stopColor="#FFF0C0" /><stop offset="1" stopColor="#FFDD85" stopOpacity=".2" /></radialGradient>
        <linearGradient id="bird-wing" x2="0" y2="1"><stop offset="0" stopColor="#FFC94A" /><stop offset="1" stopColor="#D37F0C" /></linearGradient>
        <linearGradient id="bird-beak" x2="0" y2="1"><stop offset="0" stopColor="#FFA95A" /><stop offset="1" stopColor="#D4581A" /></linearGradient>
        <radialGradient id="bird-eye" cx=".5" cy=".75" r=".7"><stop offset="0" stopColor="#6B4A33" /><stop offset=".6" stopColor="#23181A" /><stop offset="1" stopColor="#120D12" /></radialGradient>
        <radialGradient id="bird-blush"><stop offset="0" stopColor="#FF7F5E" stopOpacity=".7" /><stop offset="1" stopColor="#FF7F5E" stopOpacity="0" /></radialGradient>
        <radialGradient id="bird-shadow"><stop offset="0" stopColor="#10240F" stopOpacity=".4" /><stop offset="1" stopColor="#10240F" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="192" rx="62" ry="8" fill="url(#bird-shadow)" />
      <g className="bird-body">
        <path d="M82 178v14m-10 0h20M118 178v14m-10 0h20" stroke="#D9702B" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M100 28c-6-14 4-22 12-20-6 4-4 10 0 16 4-8 12-10 18-6-10 2-12 8-14 16z" fill="#E5432F" />
        <path d={FLUFF.edge} fill="url(#bird-coat)" />
        <ellipse cx="100" cy="108" rx="74" ry="76" fill="url(#bird-coat)" />
        <ellipse cx="100" cy="134" rx="48" ry="44" fill="url(#bird-belly)" />
        <path d={FLUFF.down} stroke="#E9B94D" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".55" />
        <path className="bird-wing-l" d="M30 100c-20 14-22 42-6 54 16-4 28-22 26-44z" fill="url(#bird-wing)" />
        <path className="bird-wing-r" d="M170 100c20 14 22 42 6 54-16-4-28-22-26-44z" fill="url(#bird-wing)" />
        <circle cx="56" cy="108" r="16" fill="url(#bird-blush)" />
        <circle cx="144" cy="108" r="16" fill="url(#bird-blush)" />
        {mood === 'sleep' || mood === 'happy' ? (
          <path
            d={mood === 'sleep' ? 'M62 88q11 10 22 0M116 88q11 10 22 0' : 'M62 90q11-14 22 0M116 90q11-14 22 0'}
            stroke="#24384A" strokeWidth="6" strokeLinecap="round" fill="none"
          />
        ) : (
          <g className="bird-eyes" fill="url(#bird-eye)">
            <circle cx={mood === 'think' ? 76 : 73} cy={mood === 'think' ? 82 : 87} r="10" />
            <circle cx={mood === 'think' ? 130 : 127} cy={mood === 'think' ? 82 : 87} r="10" />
            <circle cx={mood === 'think' ? 79 : 76} cy={mood === 'think' ? 78 : 83} r="3.5" fill="#fff" />
            <circle cx={mood === 'think' ? 133 : 130} cy={mood === 'think' ? 78 : 83} r="3.5" fill="#fff" />
          </g>
        )}
        <path
          d={mood === 'happy' ? 'M84 102h32c0 20-32 20-32 0z' : 'M84 104q16-12 32 0-16 18-32 0z'}
          fill="url(#bird-beak)"
        />
      </g>
    </svg>
  )
}
