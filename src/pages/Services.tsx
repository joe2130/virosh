import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { Section, Track } from '@/components/sections/ServiceBlocks'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/data/services'

export default function Services() {
  const [active, setActive] = useState(0)
  return (
    <>
      <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night pt-36 pb-24 text-paper lg:pt-48 lg:pb-32">
        <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
        <div aria-hidden className="a-glow absolute -top-60 right-[-10%] -z-10 size-[860px] rounded-full bg-[radial-gradient(closest-side,rgb(130_169_35/0.3),transparent)]" />
        <div className="wrap">
          <Reveal immediate y={12}><p className="label mb-6 text-brand">Our services</p></Reveal>
          <AnimatedText as="h1" immediate delay={0.1} text="Technology, talent and learning, *under one roof.*" className="display-1 max-w-[15ch]" />
          <Reveal immediate delay={0.4}>
            <p className="lede mt-7 max-w-[54ch] text-fog">Take one service on its own, or combine several. Each one is designed to connect with the others, so you deal with a single partner.</p>
          </Reveal>

          <div className="mt-20 grid gap-14 lg:mt-28 lg:grid-cols-[1.55fr_1fr] lg:gap-20">
            <ul className="border-t border-line-dark">
              {services.map((s, i) => (
                <li key={s.slug} className="border-b border-line-dark">
                  <Link to={s.path} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group block py-8">
                    <div className="flex items-center gap-5">
                      <s.icon aria-hidden className="size-6 shrink-0 text-brand" strokeWidth={1.6} />
                      <h2 className="flex-1 font-display text-[clamp(1.55rem,3.2vw,2.9rem)] leading-tight font-bold tracking-tight transition-[color,transform] duration-500 ease-brand group-hover:translate-x-2 group-hover:text-brand">{s.name}</h2>
                      <ArrowRight aria-hidden className="size-6 shrink-0 text-brand transition-transform duration-500 ease-brand group-hover:translate-x-1" />
                    </div>
                    <p className="mt-3 max-w-[56ch] text-fog sm:pl-11">{s.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <div aria-hidden className="hidden lg:block">
              <div className="sticky top-32 aspect-[4/5] overflow-hidden rounded-2xl">
                {services.map((s, i) => (
                  <Picture key={s.slug} name={s.image} alt="" sizes="34vw" className={`!absolute inset-0 transition-[opacity,scale] duration-700 ease-brand ${i === active ? 'opacity-100' : 'scale-105 opacity-0'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading title="However you start, the approach is the same" className="mb-16 [&_h2]:max-w-[20ch]" />
        <Track steps={[
          ['Understand', 'Your objectives, challenges and requirements come first.'],
          ['Strategise', 'We identify the skills, technology and approach that suit.'],
          ['Deliver', 'The right expertise and solutions are brought together.'],
          ['Evolve', 'We support improvement as your needs change.'],
        ]} />
      </Section>
      <ContactCTA title="Not sure which service fits?" text="Describe the problem in your own words. We will help you work out what would solve it." secondary={{ label: 'About Virosh', to: '/about' }} />
    </>
  )
}
