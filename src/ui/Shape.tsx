const PATHS: Record<string, string> = {
  circle: 'M50 6a41 41 0 1 1 0 82 41 41 0 0 1 0-82z',
  square: 'M20 9h60a8 8 0 0 1 8 8v60a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V17a8 8 0 0 1 8-8z',
  triangle: 'M44 11a7 7 0 0 1 12 0l35 64a7 7 0 0 1-6 10H15a7 7 0 0 1-6-10z',
  star: 'M50 6l13 26 29 4-21 20 5 29-26-14-26 14 5-29L8 36l29-4z',
}

/** 平涂的积木，只有一道厚底边；中间保持原色，方便认颜色 */
export function Shape({ id, fill }: { id: string; fill: string }) {
  const d = PATHS[id]
  const join = { strokeWidth: 4, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g transform="translate(0 8)"><path d={d} fill={fill} stroke={fill} {...join} /><path d={d} fill="#23395B" stroke="#23395B" {...join} opacity=".32" /></g>
      <path d={d} fill={fill} stroke={fill} {...join} />
    </svg>
  )
}
