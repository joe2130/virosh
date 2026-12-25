import { motion } from 'motion/react'
import { EASE } from '@/lib/motion'

interface Props {
  /** Wrap words in *asterisks* to accent them. */
  text: string
  as?: 'h1' | 'h2' | 'p'
  className?: string
  accent?: string
  delay?: number
  /** Animate on mount instead of on scroll. Use for hero headlines. */
  immediate?: boolean
  id?: string
}

/** Word-by-word masked reveal. */
export function AnimatedText({ text, as = 'h2', className = '', accent = 'text-brand', delay = 0, immediate, id }: Props) {
  const Tag = motion[as]
  let on = false
  const words = text.split(' ').map((raw) => {
    if (raw.startsWith('*')) on = true
    const accented = on
    if (/\*[.,!?]?$/.test(raw)) on = false
    return { word: raw.replace(/\*/g, ''), accented }
  })
  const trigger = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }

  return (
    <Tag
      id={id}
      className={className}
      initial="hide"
      {...trigger}
      variants={{ hide: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}
    >
      {words.map(({ word, accented }, i) => (
        <span key={i}>
          <span className="-mt-[0.12em] -mb-[0.2em] inline-block overflow-hidden pt-[0.12em] pr-[0.05em] -mr-[0.05em] pb-[0.2em] align-bottom">
            <motion.span
              className={`-mb-[0.2em] inline-block pb-[0.2em] ${accented ? accent : ''}`}
              variants={{ hide: { y: '115%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: { duration: 0.95, ease: EASE } } }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}
