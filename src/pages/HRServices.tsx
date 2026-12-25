import { Benefits, CheckList, HeroCopy, Overview, Section, ServiceOutro, Track } from '@/components/sections/ServiceBlocks'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getService } from '@/data/services'

const lifecycle: { stage: string; text: string; items: string[] }[] = [
  { stage: 'Join', text: 'Finding people and giving them a good start.', items: ['Recruitment Process Outsourcing', 'Employee Onboarding'] },
  { stage: 'Work', text: 'The administration that has to be right every month.', items: ['Payroll and Benefits Administration', 'Employee Records Management', 'HR Administration'] },
  { stage: 'Grow', text: 'Fair reviews, clear rewards and reasons to stay.', items: ['Performance Evaluation', 'Compensation Planning', 'Employee Retention Support'] },
]

export default function HRServices() {
  const service = getService('hr-services')
  return (
    <>
      <section data-surface="light" className="relative overflow-hidden bg-paper">
        <div className="wrap grid items-center gap-12 pt-32 pb-16 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-20">
          <HeroCopy
            tone="light"
            slug="hr-services"
            title="People operations that *help businesses thrive.*"
            text="Support your organisation across the employee lifecycle with recruitment outsourcing and tailored HR services."
          />
          <Reveal immediate delay={0.25} y={40}>
            <Picture name={service.image} alt={service.imageAlt} priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] rounded-2xl lg:aspect-[4/5] lg:max-h-[70vh] lg:w-full" />
          </Reveal>
        </div>
      </section>

      <Section tone="mist">
        <Overview title="From first day to retirement.">
          <p>Every employee passes through the same stages: joining, being paid, being reviewed, developing and, one day, leaving. Each stage carries work that must be accurate and considerate.</p>
          <p>We take on the parts you would rather not run in-house and shape them around your policies, so your own HR team can spend its time with people.</p>
        </Overview>
      </Section>

      <Section>
        <SectionHeading title="What we cover, stage by stage" className="mb-14" />
        <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-3">
          {lifecycle.map((l, i) => (
            <Reveal key={l.stage} delay={i * 0.1} className={`p-8 lg:min-h-[28rem] lg:p-10 ${['bg-white', 'bg-[#e4edc9]', 'bg-brand'][i]}`}>
              <h3 className="font-display text-5xl font-bold tracking-tight lg:text-6xl">{l.stage}</h3>
              <p className="mt-4 max-w-[30ch]">{l.text}</p>
              <ul className="mt-10 border-t border-ink/25">
                {l.items.map((x) => <li key={x} className="border-b border-ink/25 py-3.5 font-semibold">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="night">
        <Benefits dark title="What changes for your team" items={[
          ['More time for people', 'Routine administration moves off your HR team’s desk.'],
          ['Consistent process', 'Hiring, records and reviews follow one agreed way of working.'],
          ['Support that scales', 'Outsource one activity or several, and adjust as headcount changes.'],
        ]} />
      </Section>

      <Section>
        <SectionHeading title="How we work with HR teams" className="mb-16" />
        <Track steps={[
          ['Listen', 'We learn your policies, tools and pressure points.'],
          ['Define', 'Together we agree what moves to us and what stays with you.'],
          ['Set up', 'Processes, records and contacts are put in place.'],
          ['Run and review', 'We handle the work and check in regularly on how it is going.'],
        ]} />
        <div className="mt-24 grid gap-8 border-t border-line pt-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="font-display text-3xl font-bold tracking-tight">Choose how much to hand over</h3>
            <p className="mt-4 max-w-[44ch] text-muted">The arrangement is yours to set. These are the models we work with.</p>
          </div>
          <CheckList className="border-t border-line" items={['Full outsourcing', 'Co-sourcing with your in-house team', 'Partial outsourcing of selected activities', 'Sub-contracting']} />
        </div>
      </Section>

      <ServiceOutro slug="hr-services" title="Give your people team some room." text="Tell us which HR activities take the most time today, and we will suggest where to start." />
    </>
  )
}
