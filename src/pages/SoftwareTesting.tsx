import { Benefits, HeroCopy, Overview, Section, ServiceOutro, Track } from '@/components/sections/ServiceBlocks'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TestingVisual } from '@/components/visuals/ServiceVisuals'

const includes: [string, string][] = [
  ['Software Quality Assurance', 'Is the way we build software likely to produce good software?'],
  ['Functional Testing', 'Does each feature do what the requirement says?'],
  ['Web Application Testing', 'Does it work across the browsers and screens people use?'],
  ['Mobile Application Testing', 'Does it hold up on real devices and changing connections?'],
  ['Test Analysis', 'What should be tested, in what order, and why?'],
  ['Quality Engineering', 'How do we catch problems earlier next time?'],
]
const types = ['Manual testing', 'Automated testing', 'System integration and API testing', 'Performance and load testing', 'User acceptance testing', 'Security-related testing']

export default function SoftwareTesting() {
  return (
    <>
      <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night text-paper">
        <div aria-hidden className="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(#000,transparent_85%)]" />
        <div className="wrap pt-36 pb-16 lg:pt-44">
          <div className="max-w-[60rem]">
            <HeroCopy
              slug="software-testing"
              title="Quality isn't an afterthought. *It's the foundation.*"
              text="Help deliver reliable digital experiences through structured software testing and quality assurance."
            />
          </div>
          <Reveal immediate delay={0.4} y={40} className="mx-auto mt-12 max-w-[54rem] lg:-mt-24 lg:mr-0 lg:max-w-[46rem]"><TestingVisual /></Reveal>
        </div>
      </section>

      <Section>
        <Overview image="software-testing" title="Find it before your users do.">
          <p>A fault costs least on the day it is made. Structured testing brings that day closer, with clear cases, honest reporting and results your developers can act on.</p>
          <p>We can join your existing team or work alongside it, starting from the requirements you already have.</p>
        </Overview>
      </Section>

      <Section tone="mist">
        <SectionHeading title="What we test, and the question it answers" className="mb-14 [&_h2]:max-w-[20ch]" />
        <dl className="border-t-2 border-ink">
          {includes.map(([h, q]) => (
            <Reveal key={h} className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[1fr_1.5fr] md:items-baseline">
              <dt className="display-3">{h}</dt>
              <dd className="text-lg text-muted">{q}</dd>
            </Reveal>
          ))}
        </dl>
        <h3 className="mt-16 font-display text-lg font-bold">Types of testing available</h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {types.map((t) => <li key={t} className="rounded-md border border-ink/25 bg-white px-4 py-2">{t}</li>)}
        </ul>
      </Section>

      <Section tone="night">
        <SectionHeading dark title="Engagement that *suits the work*" className="mb-14" />
        <div className="grid gap-5 lg:grid-cols-2">
          {([
            ['Dedicated Testing Teams', 'A stable team that works only on your product and learns it in depth.', 'Suits long-running products, regular releases and changing scope.'],
            ['Time and Materials Engagement', 'You pay for the time and resources used, and adjust effort as you go.', 'Suits short projects, variable workloads and scope that is still forming.'],
          ] as const).map(([h, t, fit], i) => (
            <Reveal key={h} delay={i * 0.1} className="flex flex-col rounded-2xl border border-line-dark bg-coal p-8 lg:min-h-[22rem] lg:p-12">
              <h3 className="max-w-[14ch] font-display text-3xl leading-[1.1] font-bold tracking-tight lg:text-[2.6rem]">{h}</h3>
              <p className="mt-5 max-w-[42ch] text-fog">{t}</p>
              <p className="mt-8 border-t border-line-dark pt-5 lg:mt-auto">{fit}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="How a test cycle runs" className="mb-16" />
        <Track steps={[
          ['Analyse', 'Requirements and risks decide what matters most.'],
          ['Plan', 'Scope, environments, data and schedule are agreed.'],
          ['Design', 'Test cases are written so anyone can repeat them.'],
          ['Execute', 'Tests run, and defects are logged with clear steps.'],
          ['Report', 'You see what passed, what did not, and what to fix first.'],
        ]} />
      </Section>

      <Section className="!pt-0">
        <Benefits title="Why it pays to be thorough" items={[
          ['Confident releases', 'Decisions to ship rest on results you can see.'],
          ['Less rework', 'Problems found early are simpler to correct.'],
          ['A smoother experience', 'Users meet fewer faults, and trust the product more.'],
        ]} />
      </Section>

      <ServiceOutro slug="software-testing" title="Put your next release to the test." text="Tell us what you are building and when it ships. We will suggest where testing should begin." />
    </>
  )
}
