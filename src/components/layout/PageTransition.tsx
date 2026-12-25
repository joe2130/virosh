import { AnimatePresence, motion } from 'motion/react'
import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigationType, type Location } from 'react-router-dom'
import { EASE } from '@/lib/motion'

const positions = new Map<string, number>()

/** Runs inside the new page once it has rendered: restores, jumps to a hash, or goes to the top. */
function ScrollOnEnter({ location }: { location: Location }) {
  const type = useNavigationType()
  const first = useRef(true)
  useEffect(() => {
    const samePageMove = !first.current
    first.current = false
    const saved = type === 'POP' ? positions.get(location.key) : undefined
    if (saved !== undefined) window.scrollTo(0, saved)
    else if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el?.scrollIntoView({ behavior: samePageMove && !calm ? 'smooth' : 'auto' })
    } else window.scrollTo(0, 0)

    // Swapping pages shrinks the document and fires one last scroll event; ignore it.
    const save = () => {
      if ((window.history.state?.key ?? 'default') === location.key) positions.set(location.key, window.scrollY)
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key])
  return null
}

export function PageTransition({ children }: { children: (location: Location) => ReactNode }) {
  const location = useLocation()
  useEffect(() => { window.history.scrollRestoration = 'manual' }, [])
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.45, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.22 } }}
      >
        <Suspense fallback={<div data-surface="dark" className="min-h-screen bg-night" />}>
          {children(location)}
          <ScrollOnEnter location={location} />
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}
