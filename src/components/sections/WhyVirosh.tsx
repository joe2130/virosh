import { AnimatedText } from '@/components/ui/AnimatedText'
import { Reveal } from '@/components/ui/Reveal'

const principles = [
  ['Industry Understanding', 'Bringing a practical understanding of technology and business environments.'],
  ['Expertise That Matters', 'Connecting organisations with relevant technical knowledge and capabilities.'],
  ['Commitment to Quality', 'Focusing on high-quality, cost-effective, and innovative solutions.'],
  ['Partnership Built on Trust', 'Working with transparency, integrity, and a shared commitment to success.'],
]

export function WhyVirosh() {
  return (
    <section data-surface="light" className="bg-paper py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <AnimatedText text="Built on expertise. *Driven by your success.*" accent="text-brand-ink" className="display-1 max-w-[11ch]" />
          <Reveal delay={0.15}>
            <p className="lede mt-7 max-w-[46ch] text-muted">
              We believe meaningful business progress begins with understanding people, challenges, and possibilities. Our
              approach combines technical knowledge, industry understanding, and a commitment to delivering value.
            </p>
          </Reveal>
        </div>
        <ol className="border-t border-ink">
          {principles.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className="group grid grid-cols-[3.25rem_1fr] border-b border-line py-9 sm:grid-cols-[5.5rem_1fr] lg:py-12">
              <span className="font-display text-lg font-bold text-brand-ink">0{i + 1}</span>
              <div className="transition-transform duration-500 ease-brand group-hover:translate-x-2">
                <h3 className="font-display text-2xl leading-tight font-bold tracking-tight lg:text-3xl">{title}</h3>
                <p className="mt-3 max-w-[44ch] text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
