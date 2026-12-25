import { motion } from 'motion/react'
import { Benefits, HeroCopy, Overview, Section, ServiceOutro, Track } from '@/components/sections/ServiceBlocks'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EASE } from '@/lib/motion'

const deliverables: { group: string; items: string[] }[] = [
  { group: 'Explain', items: ['Technical Documentation', 'User Manuals', 'Product Specifications'] },
  { group: 'Promote', items: ['SEO Content', 'Copywriting', 'Social Media Content'] },
  { group: 'Present', items: ['Presentation Design', 'Brochure Design', 'eBook Design'] },
  { group: 'Teach', items: ['Education Technology Content'] },
]

/** A sentence being edited, which is the service in miniature. */
function Redline() {
  const strike = (delay: number) => ({
    initial: { backgroundSize: '0% 2px' },
    animate: { backgroundSize: '100% 2px' },
    transition: { duration: 1.1, delay, ease: EASE },
  })
  return (
    <figure className="relative rotate-[1.2deg] rounded-sm bg-white p-7 shadow-[0_40px_80px_-30px_rgb(20_30_20/0.35)] sm:p-11">
      <figcaption className="label mb-8 text-brand-ink">Before and after</figcaption>
      <p className="font-display text-[clamp(1.1rem,1.7vw,1.4rem)] leading-[1.9] text-muted">
        <motion.span className="bg-[linear-gradient(#b3211e,#b3211e)] bg-[position:0_55%] bg-no-repeat box-decoration-clone" {...strike(0.9)}>
          In order to effectuate initiation of the device, the user should ensure that the button located on the upper
          surface is depressed for a duration of three seconds.
        </motion.span>
      </p>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8, ease: EASE }}
        className="mt-8 border-t border-line pt-8 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] font-bold tracking-tight"
      >
        To start the device, hold the top button for <span className="bg-[linear-gradient(transparent_62%,var(--color-brand)_62%)]">three seconds.</span>
      </motion.p>
    </figure>
  )
}

export default function TechnicalWriting() {
  return (
    <>
      <section data-surface="light" className="relative isolate overflow-hidden bg-mist">
        <span aria-hidden className="absolute -right-10 -bottom-40 -z-10 font-display text-[42rem] leading-none font-extrabold tracking-tighter text-white/70 select-none">Aa</span>
        <div className="wrap grid items-center gap-14 pt-36 pb-20 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-32">
          <HeroCopy
            tone="light"
            slug="technical-writing"
            title="Make complex information *clear.*"
            text="Create meaningful technical content and documentation that helps people understand, use, and engage with products."
          />
          <Reveal immediate delay={0.3} y={40}><Redline /></Reveal>
        </div>
      </section>

      <Section>
        <Overview flip image="technical-writing" title="Written for the person reading it.">
          <p>Experts know their product too well to see where newcomers get lost. Our writers stand in between: they learn how something works, then explain it to the people who need it.</p>
          <p>That covers manuals and specifications as well as the web, social and design content that introduces a product in the first place.</p>
        </Overview>
      </Section>

      <Section tone="night">
        <SectionHeading dark title="What we write and design" className="mb-14" />
        <div className="border-t border-line-dark">
          {deliverables.map((d) => (
            <Reveal key={d.group} className="grid gap-x-10 gap-y-4 border-b border-line-dark py-9 lg:grid-cols-[1fr_2.6fr]">
              <h3 className="pt-2 text-xl font-semibold text-brand">{d.group}</h3>
              <ul className="font-display text-[clamp(1.7rem,3.9vw,3.6rem)] leading-[1.16] font-bold tracking-[-0.035em]">
                {d.items.map((x) => <li key={x} className="transition-colors duration-300 hover:text-brand">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Benefits title="What clear content does" items={[
          ['Helps people help themselves', 'Good instructions answer the question before it becomes a support request.'],
          ['Keeps teams aligned', 'A shared specification means everyone builds the same thing.'],
          ['Presents you well', 'Consistent language and design make a product easier to trust.'],
        ]} />
      </Section>

      <Section tone="mist">
        <SectionHeading title="How a document takes shape" className="mb-16" />
        <Track steps={[
          ['Audience', 'Who will read this, and what do they need to do next?'],
          ['Research', 'We talk to your experts and use the product ourselves where we can.'],
          ['Structure', 'An outline you can approve before the writing starts.'],
          ['Draft and design', 'Words and layout are developed together.'],
          ['Review', 'Your experts check the facts. We check the clarity.'],
        ]} />
      </Section>

      <ServiceOutro slug="technical-writing" title="What do you need to explain?" text="Send us the product, the audience and the format. We will work out the clearest way to say it." />
    </>
  )
}
