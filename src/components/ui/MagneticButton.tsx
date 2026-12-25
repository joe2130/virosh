import { motion, useMotionValue, useSpring } from 'motion/react'
import type { ReactNode } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'

/** Pulls its child slightly toward the cursor. Inert on touch and with reduced motion. */
export function MagneticButton({ children, className = '', enabled = true }: { children: ReactNode; className?: string; enabled?: boolean }) {
  const fine = useFinePointer()
  const spring = { stiffness: 220, damping: 20, mass: 0.4 }
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)
  const box = `inline-flex max-w-full ${className}`
  if (!enabled || !fine) return <div className={box}>{children}</div>
  return (
    <motion.div
      className={box}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.16)
        y.set((e.clientY - r.top - r.height / 2) * 0.22)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}
