import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { services } from '@/data/services'

export function ServiceCards() {
  return (
    <ul className="grid pt-px pl-px md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08}><ServiceCard service={s} /></Reveal>
      ))}
    </ul>
  )
}

export function ServicesGrid() {
  return (
    <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night py-24 text-paper lg:py-36">
      <div aria-hidden className="absolute -top-60 -left-60 -z-10 size-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(130_169_35/0.2),transparent)]" />
      <div className="wrap">
        <div className="mb-14 grid items-end gap-6 lg:mb-20 lg:grid-cols-[1.5fr_1fr]">
          <SectionHeading dark eyebrow="What we do" title="Expertise that connects *every part of your business.*" />
          <Reveal>
            <p className="lede max-w-[46ch] text-fog">
              From building digital products to bringing the right people and expertise together, our services are designed
              to help organisations move forward with confidence.
            </p>
          </Reveal>
        </div>
        <ServiceCards />
      </div>
    </section>
  )
}
