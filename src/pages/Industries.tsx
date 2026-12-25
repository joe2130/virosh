import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { industries } from '@/data/industries'
import { getService } from '@/data/services'

export default function Industries() {
  return (
    <>
      <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night pt-36 pb-14 text-paper lg:pt-48">
        <Picture name="cta-towers" alt="" priority parallax className="!absolute inset-0 -z-20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#101310_30%,rgb(16_19_16/0.68))]" />
        <div className="wrap">
          <Reveal immediate y={12}><p className="label mb-6 text-brand">Industries</p></Reveal>
          <AnimatedText as="h1" immediate delay={0.1} text="Understanding industries. *Enabling possibilities.*" className="display-1 max-w-[13ch]" />
          <Reveal immediate delay={0.4}>
            <p className="lede mt-7 max-w-[52ch] text-paper/85">Every sector has its own pressures, vocabulary and pace. We bring technology, talent and learning support that respects them.</p>
          </Reveal>
          <Reveal immediate delay={0.55}>
            <nav aria-label="Industries on this page" className="mt-16 border-t border-line-dark pt-4 lg:mt-24">
              <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:flex lg:justify-between">
                {industries.map((i) => (
                  <li key={i.id}><Link to={`#${i.id}`} className="inline-block py-2 font-semibold transition-colors hover:text-brand">{i.name}</Link></li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </section>

      {industries.map((ind, i) => {
        const flip = i % 2 === 1
        return (
          <section
            key={ind.id}
            id={ind.id}
            data-surface="light"
            aria-labelledby={`${ind.id}-title`}
            className={`scroll-mt-16 py-20 lg:py-28 ${flip ? 'bg-mist' : 'bg-paper'}`}
          >
            <div className={`wrap grid items-center gap-10 lg:gap-20 ${flip ? 'lg:grid-cols-[1fr_1.15fr]' : 'lg:grid-cols-[1.15fr_1fr]'}`}>
              <Reveal className={flip ? 'lg:order-2' : ''}>
                <Picture name={ind.image} alt={ind.imageAlt} className="aspect-[3/2] rounded-2xl lg:aspect-[5/4]" sizes="(min-width: 1024px) 52vw, 100vw" parallax />
              </Reveal>
              <div>
                <ind.icon aria-hidden className="mb-6 size-8 text-brand-ink" strokeWidth={1.5} />
                <AnimatedText id={`${ind.id}-title`} text={ind.name} className="display-2" />
                <Reveal>
                  <p className="lede mt-5 max-w-[50ch] text-muted">{ind.overview}</p>
                  <h3 className="mt-9 font-display font-bold">Relevant services</h3>
                  <ul className="mt-3 border-t border-line">
                    {ind.services.map(({ slug, how }) => {
                      const s = getService(slug)
                      return (
                        <li key={slug} className="border-b border-line">
                          <Link to={s.path} className="group flex items-center justify-between gap-4 py-4">
                            <span><span className="block font-semibold">{s.name}</span><span className="block text-[0.98rem] leading-snug text-muted">{how}</span></span>
                            <ArrowRight aria-hidden className="size-5 shrink-0 text-brand-ink transition-transform duration-500 ease-brand group-hover:translate-x-1" />
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                  <Button to="/contact" variant="outline-dark" className="mt-8 w-full sm:w-auto">Discuss your requirements</Button>
                </Reveal>
              </div>
            </div>
          </section>
        )
      })}
      <ContactCTA title="Working in another field? Let's talk." text="Much of what we do carries across sectors. Tell us about yours and what you are trying to achieve." />
    </>
  )
}
