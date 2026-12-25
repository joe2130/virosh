import type { ReactNode } from 'react'

/** Small isometric drawing kit shared by the hero and every service illustration. */
const C = 0.866
export const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * 0.5 - z]
const pts = (...p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
export const path = (...p: [number, number][]) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`

/** Draws its children flat on the floor plane at height z. */
export const Floor = ({ z = 0, children }: { z?: number; children: ReactNode }) => (
  <g transform={`matrix(${C} .5 -${C} .5 0 ${-z})`}>{children}</g>
)

export function Plate({ size, z = 0, fill = 'rgb(30 38 30 / .78)', stroke = 'rgb(255 255 255 / .24)', depth = 9 }: {
  size: number; z?: number; fill?: string; stroke?: string; depth?: number
}) {
  const h = size / 2
  return (
    <>
      <Floor z={z - depth}><rect x={-h} y={-h} width={size} height={size} rx={16} fill="rgb(10 13 10 / .8)" stroke="rgb(255 255 255 / .1)" /></Floor>
      <Floor z={z}><rect x={-h} y={-h} width={size} height={size} rx={16} fill={fill} stroke={stroke} strokeWidth={1.2} /></Floor>
    </>
  )
}

const tones = {
  green: ['#c4e667', '#87ad28', '#5f7c18'],
  dark: ['#3a453a', '#252d25', '#1a201a'],
  mid: ['#5a6759', '#3b453a', '#2a322a'],
  light: ['#f5f6f2', '#cdd3c6', '#aab1a3'],
  red: ['#ff6d66', '#c93430', '#96221f'],
  ink: ['#2b332b', '#1c221c', '#121612'],
} as const
export type Tone = keyof typeof tones

export function Box({ x, y, z = 0, w, d, h, tone = 'dark', opacity }: {
  x: number; y: number; z?: number; w: number; d: number; h: number; tone?: Tone; opacity?: number
}) {
  const [top, left, right] = tones[tone]
  const t = z + h
  return (
    <g opacity={opacity} strokeLinejoin="round">
      <polygon points={pts(iso(x, y + d, t), iso(x + w, y + d, t), iso(x + w, y + d, z), iso(x, y + d, z))} fill={left} />
      <polygon points={pts(iso(x + w, y, t), iso(x + w, y + d, t), iso(x + w, y + d, z), iso(x + w, y, z))} fill={right} />
      <polygon points={pts(iso(x, y, t), iso(x + w, y, t), iso(x + w, y + d, t), iso(x, y + d, t))} fill={top} />
    </g>
  )
}

/** A simple standing figure: the logo's head-and-body idea, reduced to a game piece. */
export function Person({ x, y, z = 0, s = 1, tone = 'mid' }: { x: number; y: number; z?: number; s?: number; tone?: Tone }) {
  const [px, py] = iso(x, y, z)
  const [a, b] = tones[tone]
  return (
    <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${s})`}>
      <ellipse rx={15} ry={7.5} fill="#000" opacity={0.32} />
      <path d="M-10 0C-10-20-7-32 0-32S10-20 10 0A10 5 0 0 1-10 0Z" fill={b} />
      <circle cy={-42} r={8.5} fill={a} />
    </g>
  )
}

export const Glow = ({ id, r, cy = 0, opacity = 0.55 }: { id: string; r: number; cy?: number; opacity?: number }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor="#a6ce39" stopOpacity={opacity} />
        <stop offset="1" stopColor="#a6ce39" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cy={cy} r={r} fill={`url(#${id})`} />
  </>
)
