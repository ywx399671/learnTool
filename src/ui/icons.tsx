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
export const BookIcon = () => (
  <svg {...box}><path {...line} strokeWidth={4} d="M24 12C18 8 11 8 6 10v28c5-2 12-2 18 2 6-4 13-4 18-2V10c-5-2-12-2-18 2zv28" /></svg>
)
export const GearIcon = () => (
  <svg {...box}><circle {...line} cx="24" cy="24" r="7" /><path {...line} d="M24 6v6M24 36v6M6 24h6M36 24h6M11.300 11.300l4.200 4.200M32.500 32.500l4.200 4.200M11.300 36.700l4.200-4.200M32.500 15.500l4.200-4.200" /></svg>
)
