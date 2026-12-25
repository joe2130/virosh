import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'
import { EASE } from '@/lib/motion'
import { Box, Floor, Glow, Person, Plate, iso, path } from './iso'

const S = 270
const Z = { people: 0, tech: 140, core: 154, innovation: 372, growth: 505 }

/** Vertical links between two layers, drawn behind the upper one. */
function Beams({ from, to, at }: { from: number; to: number; at: [number, number][] }) {
  return (
    <>
      {at.map(([x, y], i) => {
        const d = path(iso(x, y, from), iso(x, y, to))
        return (
          <g key={i}>
            <path d={d} stroke="#a6ce39" strokeOpacity={0.3} strokeWidth={1.2} />
            <path d={d} stroke="#d5f07f" strokeWidth={2.4} strokeLinecap="round" className="a-flow" style={{ animationDelay: `${-i * 0.9}s` }} />
          </g>
        )
      })}
    </>
  )
}

function Layer({ children, order }: { children: ReactNode; order: number }) {
  return (
    <motion.g
      initial={{ opacity: 0, y: -70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.3, delay: 0.25 + order * 0.16, ease: EASE }}
    >
      {children}
    </motion.g>
  )
}

function Label({ z, children }: { z: number; children: string }) {
  const [x, y] = iso(S / 2, -S / 2, z)
  return (
    <g className="hidden sm:block">
      <path d={`M${x + 4} ${y}H${x + 40}`} stroke="#a6ce39" strokeWidth={1.2} />
      <circle cx={x + 4} cy={y} r={3} fill="#a6ce39" />
      <text x={x + 50} y={y + 5} fill="#f5f6f2" fontSize={16} fontWeight={600} fontFamily="var(--font-display)">{children}</text>
    </g>
  )
}

export function HeroVisual() {
  const fine = useFinePointer()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotateY = useTransform(sx, [-1, 1], [-9, 9])
  const rotateX = useTransform(sy, [-1, 1], [7, -7])

  useEffect(() => {
    if (!fine) return
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine, mx, my])

  return (
    <motion.div style={fine ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}>
      <svg
        viewBox="-250 -650 640 800"
        role="img"
        aria-label="Four connected layers rising from people, through technology and innovation, to growth, around a glowing green core"
        className="a-float mx-auto block max-sm:translate-x-[10%] h-auto w-full max-w-[25rem] overflow-visible sm:max-w-none"
        fill="none"
      >
        <Glow id="hero-glow" r={330} cy={-250} opacity={0.34} />

        <Layer order={0}>
          <Plate size={S} z={Z.people} />
          <Floor z={Z.people}>
            <path d="M-85-85H85V85H-85ZM-85 0H85M0-85V85" stroke="#a6ce39" strokeOpacity={0.4} strokeWidth={1.4} />
          </Floor>
          <Person x={-85} y={-85} /><Person x={0} y={-85} tone="green" /><Person x={-85} y={0} tone="light" />
          <Person x={85} y={-85} tone="light" /><Person x={-85} y={85} />
          <Person x={85} y={0} /><Person x={0} y={85} tone="light" /><Person x={85} y={85} tone="green" />
        </Layer>

        <Layer order={1}>
          <Beams from={Z.people} to={Z.tech} at={[[0, 0], [-100, 100], [100, -100], [100, 100]]} />
          <Plate size={S} z={Z.tech} />
          <Floor z={Z.tech}>
            <g stroke="#f5f6f2" strokeOpacity={0.32} strokeWidth={1.6}>
              <path d="M-112-50H-46M-112-20H-46M-112 20H-70L-46 44M112 50H46M112 20H46M112-20H70L46-44M-50-112V-46M-20-112V-46M20-112V-70L44-46M50 112V46M20 112V46M-20 112V70L-44 46" />
            </g>
            <g stroke="#d5f07f" strokeWidth={2.6} strokeLinecap="round">
              <path d="M-112-20H-46" className="a-flow" /><path d="M112 20H46" className="a-flow" /><path d="M20 112V46" className="a-flow" />
            </g>
          </Floor>
          <Box x={-46} y={-46} z={Z.tech} w={92} d={92} h={14} tone="mid" />
          <Glow id="core-glow" r={150} cy={-Z.core - 34} opacity={0.95} />
          <Box x={-31} y={-31} z={Z.core} w={62} d={62} h={58} tone="green" />
        </Layer>

        <Layer order={2}>
          <Beams from={Z.core + 58} to={Z.innovation} at={[[0, 0]]} />
          <Beams from={Z.tech} to={Z.innovation} at={[[-100, 100], [100, -100], [100, 100]]} />
          <Plate size={S} z={Z.innovation} fill="rgb(52 66 40 / .5)" />
          <Floor z={Z.innovation}>
            <circle r={34} stroke="#a6ce39" strokeWidth={2} />
            <circle r={14} fill="#a6ce39" />
            <g className="a-spin">
              <circle r={66} stroke="#f5f6f2" strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="4 8" />
              <circle cx={66} r={8} fill="#f5f6f2" /><circle cx={-66} r={8} fill="#a6ce39" />
            </g>
            <g className="a-spin-rev">
              <circle r={104} stroke="#f5f6f2" strokeOpacity={0.25} strokeWidth={1.4} />
              <circle cy={104} r={9} fill="#a6ce39" /><circle cx={-90} cy={-52} r={6} fill="#f5f6f2" />
            </g>
          </Floor>
        </Layer>

        <Layer order={3}>
          <Beams from={Z.innovation} to={Z.growth} at={[[-100, 100], [0, 0], [100, -100], [100, 100]]} />
          <Plate size={S} z={Z.growth} fill="rgb(60 74 48 / .42)" />
          <Box x={-100} y={-26} z={Z.growth} w={40} d={52} h={22} tone="mid" />
          <Box x={-46} y={-26} z={Z.growth} w={40} d={52} h={46} tone="mid" />
          <Box x={8} y={-26} z={Z.growth} w={40} d={52} h={76} tone="light" />
          <Box x={62} y={-26} z={Z.growth} w={40} d={52} h={112} tone="green" />
        </Layer>

        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }}>
          <Label z={Z.growth}>Growth</Label>
          <Label z={Z.innovation}>Innovation</Label>
          <Label z={Z.tech}>Technology</Label>
          <Label z={Z.people}>People</Label>
        </motion.g>
      </svg>
      <p aria-hidden className="mt-2 flex flex-wrap justify-center gap-x-5 text-sm font-semibold text-fog sm:hidden">
        <span>People</span><span>Technology</span><span>Innovation</span><span>Growth</span>
      </p>
    </motion.div>
  )
}
