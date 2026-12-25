import { Benefits, CheckList, HeroCopy, Overview, Section, ServiceOutro, Track } from '@/components/sections/ServiceBlocks'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TrainingVisual } from '@/components/visuals/ServiceVisuals'

const programmes: [string, string][] = [
  ['Corporate Training', 'Programmes for whole teams or departments, planned around the working week.'],
  ['Technical Upskilling', 'Practical skills for people moving to new tools or technologies.'],
  ['Customised Learning Solutions', 'Material designed from your processes and examples.'],
  ['Software Training', 'Confidence in the systems people use every day.'],
  ['Product Training', 'A working knowledge of your product for staff, partners or customers.'],
  ['Sales Process Training', 'A shared way to run conversations, from first contact to close.'],
  ['Compliance Training', 'Requirements explained through situations people recognise.'],
  ['Leadership and Professional Development', 'Presentation, communication and conflict management skills.'],
]

export default function TechnicalTraining() {
  return (
    <>
      <section data-surface="light" className="relative isolate overflow-hidden bg-brand text-ink">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-[62%] bg-[radial-gradient(closest-side,#cbe77c,transparent)]" />
        <div className="wrap grid items-center gap-10 pt-36 pb-16 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.1fr_1fr] lg:pt-32">
          <HeroCopy
            tone="green"
            slug="technical-training"
            title="Build skills. Unlock potential. Move forward."
            text="Develop customised learning experiences that help individuals and organisations adapt to new technologies, processes, and business requirements."
          />
          <Reveal immediate delay={0.3} y={40} className="mx-auto w-full max-w-[36rem]"><TrainingVisual /></Reveal>
        </div>
      </section>

      <Section>
        <Overview image="technical-training" title="Learning that survives Monday morning.">
          <p>Training works when people can use it the next day. We design around the job: the tools your team has, the tasks they repeat and the changes coming their way.</p>
          <p>Sessions can be delivered in person, online or as a blend of both, and we can train your own trainers to carry the programme on.</p>
        </Overview>
      </Section>

      <Section tone="mist">
        <SectionHeading title="Programmes we deliver" className="mb-14" />
        <ul className="grid gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map(([h, t], i) => (
            <Reveal as="li" key={h} delay={(i % 4) * 0.07} className={`flex flex-col gap-4 rounded-xl p-7 lg:min-h-[17rem] lg:justify-between ${i === 2 ? 'bg-ink text-paper' : 'bg-white'}`}>
              <h3 className="display-3">{h}</h3>
              <p className={i === 2 ? 'text-fog' : 'text-muted'}>{t}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="night">
        <SectionHeading dark title="From need to *new habit*" className="mb-16" />
        <Track dark steps={[
          ['Assess', 'We look at current skills, goals and the gap between them.'],
          ['Design', 'Content, examples and exercises are built for your context.'],
          ['Deliver', 'Workshops, online sessions or a blended programme.'],
          ['Reinforce', 'Reference material and follow-up keep the learning in use.'],
        ]} />
      </Section>

      <Section>
        <Benefits title="Why invest in learning" items={[
          ['Skills from within', 'Develop people who already know your business.'],
          ['Smoother change', 'New tools and processes land better when people are prepared.'],
          ['Motivated teams', 'Visible investment in people gives them a reason to grow with you.'],
        ]} />
        <div className="mt-20 grid gap-8 border-t border-line pt-14 lg:grid-cols-2 lg:gap-20">
          <h3 className="font-display text-3xl font-bold tracking-tight">Ways to learn</h3>
          <CheckList className="border-t border-line" items={['Custom training designed from your material', 'Blended learning, combining sessions and self-study', 'Train-the-trainer courses', 'Professional skills workshops']} />
        </div>
      </Section>

      <ServiceOutro slug="technical-training" title="What should your team learn next?" text="Tell us who needs training and what should change afterwards. We will design from there." />
    </>
  )
}
