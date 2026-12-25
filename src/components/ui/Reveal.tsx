import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/motion'

const tags = { div: motion.div, li: motion.li, p: motion.p, article: motion.article }

/** Fades and lifts content in once, the first time it is scrolled into view. */
export function Reveal({
  children, className, delay = 0, y = 26, as = 'div', immediate,
}: {
  children: ReactNode; className?: string; delay?: number; y?: number; as?: keyof typeof tags; immediate?: boolean
}) {
  const Tag = tags[as]
  const show = { opacity: 1, y: 0 }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate ? { animate: show } : { whileInView: show, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}
