import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

interface Props {
  title?: string
  text?: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string } | null
}

export function ContactCTA({
  title = "Have a challenge in mind? Let's build what's next.",
  text = 'Whether you need the right technology expertise, skilled professionals, or a trusted consulting partner, Virosh is ready to understand your requirements.',
  primary = { label: 'Start a Conversation', to: '/contact' },
  secondary = { label: 'Explore Our Services', to: '/services' },
}: Props) {
  return (
    <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-[linear-gradient(115deg,#141a10_20%,#2f4210_68%,#5c7a1b)] py-24 text-paper lg:py-36">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="a-glow absolute top-1/2 right-[-10%] size-[820px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(166_206_57/0.5),transparent)]" />
        <svg viewBox="-400 -400 800 800" className="absolute top-1/2 right-[-12rem] hidden lg:block h-[150%] -translate-y-1/2 text-paper" fill="none" stroke="currentColor">
          <g className="a-spin">
            <circle r="180" strokeOpacity=".35" strokeDasharray="3 10" /><circle cx="180" r="9" fill="#f5f6f2" stroke="none" />
          </g>
          <g className="a-spin-rev">
            <circle r="280" strokeOpacity=".22" /><circle cy="-280" r="12" fill="#101310" stroke="none" /><circle cy="280" r="6" fill="#f5f6f2" stroke="none" />
          </g>
          <circle r="380" strokeOpacity=".12" />
        </svg>
        <div className="grain absolute inset-0" />
      </div>
      <div className="wrap">
        <AnimatedText text={title} className="display-1 max-w-[14ch]" />
        <Reveal delay={0.15}>
          <p className="lede mt-7 max-w-[52ch] text-paper/85">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to={primary.to} className="w-full sm:w-auto">{primary.label}</Button>
            {secondary && <Button to={secondary.to} variant="outline-light" className="w-full sm:w-auto">{secondary.label}</Button>}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
