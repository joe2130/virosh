import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { VisionMission } from '@/components/sections/VisionMission'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const approach = [
  ['Understand', "Understand the client's business objectives, challenges, and requirements."],
  ['Strategise', 'Identify suitable skills, technology, and approaches.'],
  ['Deliver', 'Bring the required expertise and solutions together.'],
  ['Evolve', 'Support ongoing improvement and changing business needs.'],
]

function Approach() {
  const ref = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  return (
    <section data-surface="light" className="bg-mist py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <SectionHeading title="Our approach" text="Four stages take a requirement from first conversation to lasting result." className="lg:sticky lg:top-32 lg:self-start" />
        <ol ref={ref} className="relative">
          <span aria-hidden className="absolute inset-y-2 left-0 w-[3px] bg-ink/12" />
          <motion.span aria-hidden className="absolute inset-y-2 left-0 w-[3px] origin-top bg-brand-dark" style={{ scaleY: reduced ? 1 : progress }} />
          {approach.map(([h, t], i) => (
            <Reveal as="li" key={h} className="pb-16 pl-8 last:pb-0 sm:pl-14 lg:pb-24">
              <span className="font-display text-lg font-bold text-brand-ink">0{i + 1}</span>
              <h3 className="mt-1 font-display text-[clamp(2.1rem,4.6vw,4rem)] leading-none font-bold tracking-[-0.04em]">{h}</h3>
              <p className="lede mt-4 max-w-[40ch] text-muted">{t}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <section data-surface="dark" className="on-dark relative isolate flex min-h-[min(100svh,960px)] items-end overflow-hidden bg-night pt-40 pb-16 text-paper lg:pb-24">
        <Picture name="about-hero" alt="A long open-plan office with people working at rows of desks" priority parallax className="!absolute inset-0 -z-20" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#101310_8%,rgb(16_19_16/0.72)_55%,rgb(16_19_16/0.55))]" />
        <div className="wrap grid items-end gap-8 lg:grid-cols-[1.9fr_1fr]">
          <div>
            <Reveal immediate y={12}><p className="label mb-6 text-brand">About Virosh</p></Reveal>
            <AnimatedText as="h1" immediate delay={0.1} text="Bringing technology, expertise, and people *together.*" className="display-1 max-w-[14ch]" />
          </div>
          <Reveal immediate delay={0.4}>
            <p className="lede max-w-[38ch] text-paper/85">Your partner in navigating technology challenges and building business possibilities.</p>
          </Reveal>
        </div>
      </section>

      <section data-surface="light" className="bg-paper py-24 lg:py-36">
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatedText text="Over two decades of Information Technology experience." className="display-2 max-w-[15ch]" />
            <Reveal className="lede mt-9 max-w-[56ch] space-y-5 text-muted">
              <p>Virosh Consulting Services supports organisations across different industries with technology consulting, IT talent, software development, and learning solutions.</p>
              <p>We combine industry knowledge with technical expertise to support business transformation, and we aim to be a partner to our clients in every sense of the word.</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5 lg:row-span-2">
            <Picture name="about-systems" alt="An engineer with a laptop standing in a server room corridor" className="aspect-[4/5] rounded-2xl" sizes="(min-width: 1024px) 40vw, 100vw" parallax />
          </Reveal>
          <Reveal className="lg:col-span-6">
            <Picture name="about-space" alt="A quiet meeting space with a long table and tall windows" className="aspect-[16/9] rounded-2xl" sizes="(min-width: 1024px) 50vw, 100vw" parallax />
          </Reveal>
        </div>
      </section>

      <Approach />
      <VisionMission />
      <ContactCTA title="Let's create something meaningful together." />
    </>
  )
}
