import { company } from '@/data/company'

/** Original artwork with the white background removed. `light` is the green and white variant for dark surfaces. */
export function Logo({ tone, className = '' }: { tone: 'light' | 'color'; className?: string }) {
  return (
    <img
      src={`/assets/virosh-logo-${tone}.webp`}
      width={600}
      height={222}
      alt={company.name}
      className={`h-auto ${className}`}
    />
  )
}
