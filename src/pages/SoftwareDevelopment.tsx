import { Benefits, DarkHero, HeroCopy, Overview, Section, ServiceOutro } from '@/components/sections/ServiceBlocks'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DevelopmentVisual } from '@/components/visuals/ServiceVisuals'

const groups: { title: string; text: string; items: string[] }[] = [
  { title: 'Build', text: 'Software shaped around how your business works.', items: ['Custom Software Development', 'Web Application Development', 'Mobile Application Development', 'Cloud-based Solutions'] },
  { title: 'Launch', text: 'New products, taken from idea to first release.', items: ['Product Development', 'Prototype Development', 'MVP Development'] },
  { title: 'Extend', text: 'Specialist applications and long-term care.', items: ['Business-specific Applications', 'E-commerce and IoT Applications', 'Application Maintenance'] },
]
const applications = ['Business function software', 'Mobile apps', 'Medical applications', 'Payment wallets', 'Vendor management', 'Inventory management', 'Supply chain management', 'IoT applications']
const lifecycle: [string, string][] = [
  ['Requirement Discovery', 'We start with the problem: who will use the software, what they need to do, and what gets in the way today.'],
  ['Planning & Analysis', 'Scope, priorities, technology and risks are agreed before anyone writes code.'],
  ['Product Design', 'Flows and screens take shape early, while changes are still quick to make.'],
  ['Development', 'Features are built in small, reviewable steps that you can see and comment on.'],
  ['Testing & Implementation', 'The product is tested against its requirements, then released into your environment.'],
  ['Maintenance', 'Fixes, updates and improvements continue as your business changes.'],
]
const stack = ['Java', 'JavaScript', '.NET', 'Python', 'React', 'Node.js', 'Angular', 'Embedded Systems']

export default function SoftwareDevelopment() {
  return (
    <>
      <DarkHero visual={<div className="mx-auto max-w-[30rem]"><DevelopmentVisual /></div>}>
        <HeroCopy
          slug="software-development"
          title="From ideas to *intelligent digital solutions.*"
          text="Transform business requirements into reliable digital products through thoughtful planning, development, and implementation."
        />
      </DarkHero>

      <Section tone="coal">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line-dark bg-line-dark lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1} className="bg-night p-8 lg:p-10">
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand">{g.title}</h2>
              <p className="mt-3 text-fog">{g.text}</p>
              <ul className="mt-9 space-y-3.5">
                {g.items.map((x) => <li key={x} className="border-l border-brand/60 pl-4 text-lg leading-snug">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <Overview flip image="software-development" title="Built around the business function.">
          <p>Off-the-shelf tools stop at the edge of what makes your organisation different. We develop customised software for the work in between: the department process, the client product, the connected device.</p>
          <p>Applications can target web, mobile, multiple devices or the cloud, and can start as a proof of concept before you commit to the full product.</p>
        </Overview>
      </Section>

      <Section tone="mist">
        <SectionHeading title="Applications we develop" className="mb-12" />
        <ul className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-12 lg:gap-x-20">
          {applications.map((a, i) => (
            <Reveal as="li" key={a} delay={(i % 2) * 0.06} className="border-b border-line py-5 font-display text-[clamp(1.35rem,2.5vw,2.2rem)] leading-tight font-bold tracking-tight">{a}</Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="night">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading dark title="One lifecycle, *six stages.*" text="Each stage ends with something you can review, so decisions stay in your hands." />
            <h3 className="mt-14 font-display text-lg font-bold">Technologies we work with</h3>
            <ul className="mt-4 flex max-w-md flex-wrap gap-2">
              {stack.map((t) => <li key={t} className="rounded-md border border-line-dark px-3 py-1.5 text-[0.95rem] text-paper/85">{t}</li>)}
            </ul>
          </div>
          <ol className="relative border-l border-line-dark">
            {lifecycle.map(([h, t], i) => (
              <Reveal as="li" key={h} className="group relative pb-14 pl-8 last:pb-0 sm:pl-12">
                <span aria-hidden className="absolute top-2.5 -left-[7px] size-[13px] rotate-45 border border-brand bg-night transition-colors duration-500 group-hover:bg-brand" />
                <span className="font-display font-bold text-brand">0{i + 1}</span>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight lg:text-3xl">{h}</h3>
                <p className="mt-3 max-w-[50ch] text-fog">{t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <Benefits title="What you gain" items={[
          ['Software that fits', 'Your process sets the requirements, so people adopt it more easily.'],
          ['Early evidence', 'Prototypes and MVPs test an idea before the larger investment.'],
          ['Continuity', 'The same partner can plan, build, test and maintain the product.'],
        ]} />
      </Section>

      <ServiceOutro slug="software-development" title="Bring us the idea. We'll help shape it." text="A sketch, a problem or a full specification are all good places to begin." />
    </>
  )
}
