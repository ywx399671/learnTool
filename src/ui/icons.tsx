const line = {
  fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
}
const box = { viewBox: '0 0 48 48', className: 'icon', 'aria-hidden': true }

export const HomeIcon = () => (
  <svg {...box}><path {...line} d="M7 23 24 8l17 15M12 20v20h24V20" /></svg>
)
export const PlayIcon = () => (
  <svg {...box}><path d="M15 8.5v31a2 2 0 0 0 3 1.7l24-15.500a2 2 0 0 0 0-3.400L18 6.800a2 2 0 0 0-3 1.700z" fill="currentColor" /></svg>
)
export const AgainIcon = () => (
  <svg {...box}><path {...line} d="M39 24a15 15 0 1 1-5-11.200M35 5v9h-9" /></svg>
)
export const SoundIcon = () => (
  <svg {...box}><path d="M6 18h8l11-9v30l-11-9H6z" fill="currentColor" /><path {...line} strokeWidth={4} d="M32 17q5 7 0 14M37 11q10 13 0 26" /></svg>
)
export const ArrowIcon = ({ turn }: { turn: number }) => (
  <svg {...box}><path {...line} strokeWidth={7} transform={`rotate(${turn} 24 24)`} d="M9 24h29M26 11l13 13-13 13" /></svg>
)
export const EraseIcon = () => (
  <svg {...box}><path {...line} d="M17 10h22a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H17L5 24zM22 18l12 12M34 18 22 30" /></svg>
)
export const BookIcon = () => (
  <svg {...box}><path {...line} strokeWidth={4} d="M24 12C18 8 11 8 6 10v28c5-2 12-2 18 2 6-4 13-4 18-2V10c-5-2-12-2-18 2zv28" /></svg>
)
export const PawIcon = () => (
  <svg {...box}><path d="M24 23c7 0 12 7 12 12 0 7-7 5-12 5s-12 2-12-5c0-5 5-12 12-12z" fill="currentColor" /><g fill="currentColor"><ellipse cx="9" cy="22" rx="4.500" ry="6" /><ellipse cx="18" cy="12" rx="4.500" ry="6.500" /><ellipse cx="30" cy="12" rx="4.500" ry="6.500" /><ellipse cx="39" cy="22" rx="4.500" ry="6" /></g></svg>
)
export const GearIcon = () => (
  <svg {...box}><circle {...line} cx="24" cy="24" r="7" /><path {...line} d="M24 6v6M24 36v6M6 24h6M36 24h6M11.300 11.300l4.200 4.200M32.500 32.500l4.200 4.200M11.300 36.700l4.200-4.200M32.500 15.500l4.200-4.200" /></svg>
)
