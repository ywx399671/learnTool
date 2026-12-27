const PATHS: Record<string, string> = {
  circle: 'M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84z',
  square: 'M18 12h64a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z',
  triangle: 'M45 13a6 6 0 0 1 10 0l36 66a6 6 0 0 1-5 9H14a6 6 0 0 1-5-9z',
  star: 'M50 7l13 27 30 4-22 21 5 30-26-14-26 14 5-30L7 38l30-4z',
}

/** 上了漆的立体木块；光泽只加在边缘和左上角，中间保持原色，方便认颜色 */
export function Shape({ id, fill }: { id: string; fill: string }) {
  const d = PATHS[id]
  const clip = `shape-${id}`
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <clipPath id={clip}><path d={d} /></clipPath>
        <linearGradient id="shape-gloss" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset=".65" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
      </defs>
      <g transform="translate(0 5)"><path d={d} fill={fill} /><path d={d} fill="#000" opacity=".42" /></g>
      <path d={d} fill={fill} />
      <path d={d} fill="url(#shape-gloss)" />
      <g clipPath={`url(#${clip})`} fill="none" strokeLinejoin="round">
        <path d={d} stroke="#000" strokeOpacity=".2" strokeWidth="7" transform="translate(-1.500 -2)" />
        <path d={d} stroke="#fff" strokeOpacity=".6" strokeWidth="5" transform="translate(1.500 2)" />
      </g>
    </svg>
  )
}
