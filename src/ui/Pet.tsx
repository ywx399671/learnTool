import type { ReactNode } from 'react'
import type { PetId, PetStage } from '../lib/pets'
import { Star } from './Park'
import { C } from './palette'

export type PetMood = 'idle' | 'eat' | 'happy'
interface Look { main: string; deep: string; belly: string; spot: string }
const LOOKS: Record<PetId, Look> = {
  cat: { main: '#F59A4A', deep: '#DB7A26', belly: '#FFE9CF', spot: C.red },
  dino: { main: '#5DBE8A', deep: '#37966A', belly: '#E4F5D8', spot: C.yellow },
  unicorn: { main: '#FFFFFF', deep: '#CFC4EE', belly: '#F3EDFF', spot: '#9C7BD0' },
}

const Egg = ({ look }: { look: Look }) => (
  <g className="pet-egg">
    <path d="M100 42C140 42 162 108 162 142C162 180 136 202 100 202C64 202 38 180 38 142C38 108 60 42 100 42z" fill={look.belly} stroke={look.deep} strokeWidth="6" />
    <circle cx="76" cy="104" r="13" fill={look.spot} /><circle cx="128" cy="126" r="17" fill={look.spot} /><circle cx="84" cy="160" r="15" fill={look.spot} /><circle cx="116" cy="78" r="8" fill={look.spot} />
  </g>
)

/** 头后面的东西：尾巴、鬃毛、背刺。stage 越高越丰富 */
const BACK: Record<PetId, (l: Look, stage: number) => ReactNode> = {
  cat: (l) => <path d="M142 176q40 4 36-36q-2-16 8-22" stroke={l.deep} strokeWidth="15" strokeLinecap="round" fill="none" />,
  dino: (l, s) => <><path d="M136 190q34 6 52-22q-10 2-22-6t-26-10z" fill={l.main} stroke={l.main} strokeWidth="6" strokeLinejoin="round" />{s > 1 && <path d="M150 62l20-8l-6 22l20 4l-16 16l14 12l-22 6z" fill={l.spot} stroke={l.spot} strokeWidth="5" strokeLinejoin="round" />}<path d="M82 34l8-18l10 14l10-14l8 18z" fill={l.spot} stroke={l.spot} strokeWidth="5" strokeLinejoin="round" /></>,
  unicorn: (_l, s) => <><path d="M140 170q42-10 40 34q-10-8-18-4q-16 4-26-12z" fill={C.pink} /><path d="M140 40q36 14 30 52q12 20-8 40q-22-6-26-30z" fill={C.pink} />{s > 1 && <path d="M150 54q34 22 20 58q-16-8-22-28z" fill={C.blue} />}</>,
}
/** 耳朵、角 */
const TOP: Record<PetId, (l: Look) => ReactNode> = {
  cat: (l) => <><path d="M52 66L50 22L88 42zM148 66L150 22L112 42z" fill={l.main} stroke={l.main} strokeWidth="8" strokeLinejoin="round" /><path d="M60 52L58 34L74 43zM140 52L142 34L126 43z" fill={C.pink} /></>,
  dino: () => null,
  unicorn: (l) => <><path d="M58 60L48 30L80 40zM142 60L152 30L120 40z" fill={l.main} stroke={l.deep} strokeWidth="5" strokeLinejoin="round" /><path d="M100 2L112 42H88z" fill={C.blue} stroke={C.blueDeep} strokeWidth="4" strokeLinejoin="round" /><path d="M93 27l15-5" stroke={C.blueDeep} strokeWidth="4" /></>,
}
const MARK: Record<PetId, (l: Look) => ReactNode> = {
  cat: (l) => <><path d="M100 42v14M86 44l3 10M114 44l-3 10" stroke={l.deep} strokeWidth="6" strokeLinecap="round" /><path d="M36 92l-20-5M36 102l-20 4M164 92l20-5M164 102l20 4" stroke={l.deep} strokeWidth="4" strokeLinecap="round" /></>,
  dino: (l) => <><circle cx="60" cy="62" r="6" fill={l.deep} /><circle cx="140" cy="62" r="6" fill={l.deep} /><path d="M93 96v1M107 96v1" stroke={l.deep} strokeWidth="5" strokeLinecap="round" /></>,
  unicorn: () => <path d="M76 42q24 22 44 2q-4 26-24 24q-16-4-20-26z" fill={C.pink} />,
}

const CROWN = <path d="M66 40L58 2l22 14L100-6l20 22 22-14-8 38z" fill={C.yellow} stroke={C.yellowDeep} strokeWidth="5" strokeLinejoin="round" />

function Face({ mood }: { mood: PetMood }) {
  return (
    <>
      <g fill={C.pink} opacity=".75"><ellipse cx="58" cy="106" rx="10" ry="7" /><ellipse cx="142" cy="106" rx="10" ry="7" /></g>
      {mood === 'happy' ? <path d="M64 88q9-12 18 0M118 88q9-12 18 0" stroke={C.ink} strokeWidth="6" strokeLinecap="round" fill="none" /> : (
        <g className="bird-eyes"><g fill={C.ink}><circle cx="74" cy="86" r="9" /><circle cx="126" cy="86" r="9" /></g><g fill="#fff"><circle cx="77" cy="83" r="3.5" /><circle cx="129" cy="83" r="3.5" /></g></g>
      )}
      {mood === 'eat' ? <ellipse cx="100" cy="112" rx="13" ry="12" fill={C.redDeep} /> : <path d="M90 106q5 8 10 0q5 8 10 0" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    </>
  )
}

/** 宠物，画在 200×220 里：宝宝还坐在蛋壳里，长大后身体变大，再加围巾，最后戴上皇冠和披风 */
export function Pet({ id, stage, mood = 'idle', className = '' }: { id: PetId; stage: PetStage; mood?: PetMood; className?: string }) {
  const look = LOOKS[id]
  const size = [1, 0.74, 0.84, 0.94, 1][stage]
  const line = id === 'unicorn' ? { stroke: look.deep, strokeWidth: 5 } : {}
  return (
    <svg viewBox="0 -14 200 234" className={`pet pet-${mood} ${className}`} aria-hidden="true">
      <ellipse cx="100" cy="206" rx={70 * size} ry="9" fill={C.ink} opacity=".12" />
      {stage === 0 ? <Egg look={look} /> : (
        <g className="pet-body"><g transform={`translate(${100 - 100 * size} ${206 - 206 * size}) scale(${size})`}>
          {stage === 4 && <path d="M60 128L24 200q76 18 152 0L140 128z" fill={C.red} stroke={C.red} strokeWidth="6" strokeLinejoin="round" />}
          {stage > 1 && BACK[id](look, stage)}
          {stage > 1 && <><ellipse cx="78" cy="198" rx="18" ry="11" fill={look.deep} /><ellipse cx="122" cy="198" rx="18" ry="11" fill={look.deep} /></>}
          <path d="M100 118c34 0 48 26 48 50c0 24-20 34-48 34s-48-10-48-34c0-24 14-50 48-50z" fill={look.main} {...line} />
          <ellipse cx="100" cy="172" rx="29" ry="25" fill={look.belly} />
          {stage > 1 && <path d={mood === 'happy' ? 'M56 152q-24-14-24-36M144 152q24-14 24-36' : 'M58 150q-16 10-14 28M142 150q16 10 14 28'} stroke={id === 'unicorn' ? look.deep : look.main} strokeWidth="17" strokeLinecap="round" fill="none" />}
          {/* 独角兽的皇冠戴在角后面 */}
          {stage === 4 && id === 'unicorn' && CROWN}
          {TOP[id](look)}
          <path d="M100 32c42 0 66 24 66 56c0 32-28 48-66 48s-66-16-66-48c0-32 24-56 66-56z" fill={look.main} {...line} />
          {MARK[id](look)}
          <Face mood={mood} />
          {stage === 1 && <path d="M42 156l14-14 15 14 14-14 15 14 15-14 14 14 15-14 14 14q2 48-58 48t-58-48z" fill={look.belly} stroke={look.deep} strokeWidth="5" strokeLinejoin="round" />}
          {stage >= 3 && <><path d="M58 132q42 20 84 0l2 14q-44 22-88 0z" fill={C.blue} /><path d="M118 146l16 34-20-4-10-26z" fill={C.blueDeep} /></>}
          {stage === 4 && <>{id !== 'unicorn' && CROWN}<Star x={22} y={60} r={12} fill={C.yellow} /><Star x={182} y={48} r={9} fill={C.yellow} /></>}
        </g></g>
      )}
    </svg>
  )
}
