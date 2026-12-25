import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer } from '@/hooks/useMediaQuery'

/** A green dot and trailing ring that open up over links. The native cursor stays visible. */
export function CustomCursor() {
  const enabled = useFinePointer()
  const [state, setState] = useState<'hidden' | 'idle' | 'link'>('hidden')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as Element | null
      setState(t?.closest?.('input, textarea, select') ? 'hidden' : t?.closest?.('a, button') ? 'link' : 'idle')
    }
    const leave = () => setState('hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <motion.span
        className="absolute -top-[18px] -left-[18px] size-9 rounded-full border border-brand-dark"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: state === 'link' ? 1.5 : 1, opacity: state === 'hidden' ? 0 : state === 'link' ? 0.9 : 0.4 }}
        transition={{ duration: 0.3 }}
      />
      <motion.span
        className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-brand"
        style={{ x, y }}
        animate={{ opacity: state === 'idle' ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}
