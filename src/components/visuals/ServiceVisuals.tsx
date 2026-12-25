import type { ReactNode } from 'react'
import { Box, Floor, Glow, Person, Plate, iso, path, type Tone } from './iso'

const Frame = ({ label, viewBox, children }: { label: string; viewBox: string; children: ReactNode }) => (
  <svg viewBox={viewBox} role="img" aria-label={label} fill="none" className="a-float block h-auto w-full overflow-visible">{children}</svg>
)

/** Staffing: people picked from a wide pool to fill a client team. */
export function StaffingVisual() {
  const grid = [-120, -60, 0, 60, 120]
  const chosen: [number, number][] = [[-60, 0], [60, -60], [0, 120]]
  const isChosen = (x: number, y: number) => chosen.some(([a, b]) => a === x && b === y)
  const seats: [number, number][] = [[-48, 30], [28, -48], [44, 44]]
  return (
    <Frame label="A field of people, three of whom are matched to places on a smaller team platform above" viewBox="-290 -390 580 570">
      <Glow id="st-g" r={300} cy={-120} opacity={0.3} />
      <Plate size={320} />
      <Floor>
        <path d={grid.map((g) => `M-120 ${g}H120M${g}-120V120`).join('')} stroke="#f5f6f2" strokeOpacity={0.13} />
      </Floor>
      {grid.flatMap((y) => grid.map((x) => isChosen(x, y)
        ? <Floor key={`${x}${y}`}><circle cx={x} cy={y} r={17} stroke="#a6ce39" strokeWidth={2} fill="rgb(166 206 57 / .2)" /></Floor>
        : <Person key={`${x}${y}`} x={x} y={y} s={0.82} />))}
      {chosen.map(([x, y], i) => {
        const d = path(iso(x, y), iso(...seats[i], 225))
        return <g key={i}><path d={d} stroke="#a6ce39" strokeOpacity={0.4} /><path d={d} stroke="#d5f07f" strokeWidth={2.5} strokeLinecap="round" className="a-flow" style={{ animationDelay: `${-i}s` }} /></g>
      })}
      <Plate size={180} z={225} fill="rgb(70 88 48 / .72)" stroke="#a6ce39" />
      {seats.slice().sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([x, y]) => <Person key={x} x={x} y={y} z={225} s={1.25} tone={x === 44 ? 'light' : 'green'} />)}
    </Frame>
  )
}

/** Development: interface, logic and data as three layers of one product. */
export function DevelopmentVisual() {
  const lines: [number, number, number, string][] = [
    [0, 90, 0, '#a6ce39'], [24, 130, 1, '#f5f6f2'], [24, 78, 2, '#f5f6f2'], [48, 104, 3, '#d5f07f'], [48, 60, 4, '#f5f6f2'], [24, 112, 5, '#f5f6f2'], [0, 44, 6, '#a6ce39'],
  ]
  const at: [number, number][] = [[-105, 105], [105, -105], [105, 105]]
  return (
    <Frame label="Three stacked layers of a software product: data, logic and interface" viewBox="-300 -480 640 680">
      <Glow id="dv-g" r={320} cy={-150} opacity={0.32} />
      <Plate size={280} />
      {[-70, 10].flatMap((y) => [-90, 0].map((x) => <Box key={`${x}${y}`} x={x} y={y} w={66} d={56} h={x === 0 && y === 10 ? 50 : 30} tone={x === 0 && y === 10 ? 'green' : 'mid'} />))}
      {at.map(([x, y], i) => <path key={i} d={path(iso(x, y), iso(x, y, 160))} stroke="#d5f07f" strokeWidth={2} className="a-flow" />)}
      <Plate size={280} z={160} fill="rgb(40 52 34 / .6)" />
      <Floor z={160}>
        <path d="M-70-70H70V70H-70ZM-70-70L70 70M70-70L-70 70" stroke="#f5f6f2" strokeOpacity={0.4} strokeWidth={1.6} />
        <path d="M-70-70H70V70H-70Z" stroke="#d5f07f" strokeWidth={2.6} className="a-flow" />
        {[[-70, -70], [70, -70], [70, 70], [-70, 70]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={15} fill="#f5f6f2" />)}
        <circle r={24} fill="#a6ce39" />
      </Floor>
      {at.map(([x, y], i) => <path key={i} d={path(iso(x, y, 160), iso(x, y, 320))} stroke="#d5f07f" strokeWidth={2} className="a-flow" />)}
      <Plate size={280} z={320} fill="rgb(23 28 23 / .92)" stroke="rgb(166 206 57 / .7)" />
      <Floor z={320}>
        <path d="M-140-104H140" stroke="#fff" strokeOpacity={0.2} />
        <circle cx={-118} cy={-122} r={5} fill="#a6ce39" /><circle cx={-100} cy={-122} r={5} fill="#5a6759" /><circle cx={-82} cy={-122} r={5} fill="#5a6759" />
        {lines.map(([x, w, i, c]) => <rect key={i} x={-112 + x} y={-84 + i * 29} width={w} height={9} rx={4.5} fill={c} opacity={c === '#f5f6f2' ? 0.6 : 1} />)}
      </Floor>
    </Frame>
  )
}

/** Testing: a tile field under inspection. Most pass, one is flagged. */
export function TestingVisual() {
  const n = 7, s = 44, gap = 7, half = (n * (s + gap) - gap) / 2
  const pass = new Set(['0-1', '1-0', '1-3', '2-2', '3-5', '4-1', '4-4', '5-3', '6-0', '0-5', '2-6', '5-6'])
  const [dx, dy] = iso(half * 1.62, 0)
  return (
    <Frame label="A grid of test tiles with a scanning beam; passed tiles are raised in green and one is flagged red" viewBox="-350 -260 700 520">
      <Glow id="ts-g" r={340} cy={-20} opacity={0.24} />
      {Array.from({ length: n * n }, (_, k) => {
        const r = Math.floor(k / n), c = k % n, id = `${r}-${c}`
        const tone: Tone = id === '3-2' ? 'red' : pass.has(id) ? 'green' : 'dark'
        return <Box key={id} x={-half + c * (s + gap)} y={-half + r * (s + gap)} w={s} d={s} h={tone === 'red' ? 34 : tone === 'green' ? 16 : 7} tone={tone} />
      })}
      <g className="a-scan" style={{ '--scan-x': `${dx}px`, '--scan-y': `${dy}px` } as React.CSSProperties}>
        <polygon points={[iso(-half * 0.82, -half - 14, 70), iso(-half * 0.82, half + 14, 70), iso(-half * 0.82, half + 14, 0), iso(-half * 0.82, -half - 14, 0)].map((p) => p.join()).join(' ')} fill="#a6ce39" fillOpacity={0.2} />
        <path d={path(iso(-half * 0.82, -half - 14, 70), iso(-half * 0.82, half + 14, 70))} stroke="#d5f07f" strokeWidth={2.5} />
      </g>
    </Frame>
  )
}

/** Training: each block is a step up from the one before. Drawn for a green background. */
export function TrainingVisual() {
  const step = 62
  return (
    <Frame label="A rising staircase with people at different steps and one figure at the top" viewBox="-330 -400 660 620">
      <Floor z={-8}><rect x={-190} y={-150} width={380} height={300} rx={16} fill="#151915" fillOpacity={0.14} /></Floor>
      {[5, 4, 3, 2, 1, 0].map((i) => {
        const y = -170 + (5 - i) * step
        return (
          <g key={i}>
            <Box x={-85} y={y} w={170} d={step} h={(i + 1) * 40} tone={i === 5 ? 'light' : 'ink'} />
            {i === 5 && <Person x={0} y={y + 30} z={240} s={1.55} tone="ink" />}
            {i === 3 && <Person x={-32} y={y + 30} z={160} s={1.15} tone="light" />}
            {i === 1 && <Person x={34} y={y + 30} z={80} s={1.15} tone="light" />}
          </g>
        )
      })}
    </Frame>
  )
}
