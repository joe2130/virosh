import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const files = import.meta.glob<string>('../../assets/images/*.webp', { eager: true, query: '?url', import: 'default' })
const url = (name: string, w: number) => files[`../../assets/images/${name}-${w}.webp`]

interface Props {
  name: string
  alt: string
  /** Sizing and shape of the frame. */
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  parallax?: boolean
}

/** Responsive local photo with a dark fallback colour and optional light parallax. */
export function Picture({ name, alt, className = '', imgClassName = '', sizes = '100vw', priority, parallax }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const move = parallax && !reduced
  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#2a312a] ${className}`}>
      <motion.img
        src={url(name, 1600)}
        srcSet={`${url(name, 800)} 800w, ${url(name, 1600)} 1600w`}
        sizes={sizes}
        width={1600}
        height={1067}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={move ? { y, scale: 1.12 } : undefined}
        className={`photo absolute inset-0 size-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
