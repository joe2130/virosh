import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

type Variant = 'primary' | 'outline-light' | 'outline-dark' | 'dark'

const styles: Record<Variant, { base: string; arrow: string }> = {
  primary: { base: 'bg-brand text-ink hover:bg-[#b6dc4c]', arrow: 'border-ink/15' },
  dark: { base: 'bg-ink text-paper hover:bg-[#262d26]', arrow: 'border-white/15 text-brand' },
  'outline-light': { base: 'border border-white/30 text-paper hover:border-brand', arrow: 'border-white/20 text-brand' },
  'outline-dark': { base: 'border border-ink/35 text-ink hover:border-ink', arrow: 'border-ink/20 text-brand-ink' },
}

interface Props {
  children: ReactNode
  to?: string
  type?: 'button' | 'submit'
  variant?: Variant
  disabled?: boolean
  className?: string
  size?: 'md' | 'sm'
}

/** Label plus a separate arrow cell. Renders a router link when `to` is set. */
export function Button({ children, to, type = 'button', variant = 'primary', disabled, className = '', size = 'md' }: Props) {
  const s = styles[variant]
  const cls = `group/btn inline-flex w-full items-stretch justify-between overflow-hidden rounded-lg text-left font-semibold whitespace-nowrap transition-colors duration-300 disabled:cursor-progress disabled:opacity-60 ${s.base} ${
    size === 'sm' ? 'text-[0.95rem]' : 'text-base'
  }`
  const inner = (
    <>
      <span className={size === 'sm' ? 'px-4 py-2.5' : 'px-5 py-3.5 sm:px-6'}>{children}</span>
      <span className={`grid place-items-center border-l ${s.arrow} ${size === 'sm' ? 'w-10' : 'w-11 sm:w-13'}`}>
        <ArrowRight aria-hidden className="size-[1.1em] transition-transform duration-500 ease-brand group-hover/btn:translate-x-1" />
      </span>
    </>
  )
  const el = to ? (
    <Link to={to} className={cls}>{inner}</Link>
  ) : (
    <button type={type} disabled={disabled} className={cls}>{inner}</button>
  )
  return <MagneticButton className={className} enabled={variant === 'primary' || variant === 'dark'}>{el}</MagneticButton>
}
