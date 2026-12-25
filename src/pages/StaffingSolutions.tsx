import { Benefits, DarkHero, HeroCopy, Overview, Section, ServiceOutro, Track } from '@/components/sections/ServiceBlocks'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StaffingVisual } from '@/components/visuals/ServiceVisuals'

const includes: [string, string][] = [
  ['IT Talent Acquisition', 'Full-time placements for technical roles, from first brief to accepted offer.'],
  ['Short-term and Long-term Staffing', 'Contract professionals for a single release or an ongoing programme.'],
  ['Technical Resource Matching', 'Profiles compared with your stack, seniority needs and way of working.'],
  ['Developer and Tester Recruitment', 'People who build software and people who prove that it works.'],
  ['Project Manager Recruitment', 'Delivery leads, project managers and Scrum Masters.'],
  ['Candidate Screening', 'Technical and practical checks before a profile reaches you.'],
  ['Onsite and Remote Resource Models', 'Either arrangement, where the role and project allow it.'],
]
const roles = ['Technical Architects', 'Software Developers', 'Software Testing Specialists', 'Business Analysts', 'Support Engineers', 'Project Managers', 'Scrum Masters', 'Technical Writers']

export default function StaffingSolutions() {
  return (
    <>
      <DarkHero visual={<StaffingVisual />}>
        <HeroCopy
          slug="staffing-solutions"
          title="The right talent makes *all the difference.*"
          text="Bridge technology skill gaps with qualified IT professionals who align with your project requirements, team culture, and business objectives."
        />
      </DarkHero>

      <Section>
        <Overview image="staffing-solutions" title="A good match is more than a skills list.">
          <p>IT staffing plays a crucial role in a company's success. A capable person in the wrong setting still slows a project down, so we look at the work, the team and the timeline together.</p>
          <p>The result is a shortlist of professionals who can contribute early, whether you need one specialist or a whole project team.</p>
        </Overview>
      </Section>

      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <SectionHeading title="What staffing includes" className="lg:sticky lg:top-32 lg:self-start" />
          <dl className="border-t border-ink">
            {includes.map(([h, t]) => (
              <Reveal key={h} className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-2">
                <dt className="display-3">{h}</dt>
                <dd className="text-muted">{t}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="night">
        <SectionHeading dark title="Roles we help you fill" className="mb-12" />
        <Reveal>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-[clamp(1.5rem,3.3vw,3rem)] leading-[1.25] font-bold tracking-tight">
            {roles.map((r) => (
              <li key={r} className="flex items-center gap-8 text-paper/75 transition-colors duration-300 hover:text-brand">
                {r} <span aria-hidden className="h-[0.8em] w-0.5 rotate-[24deg] bg-brand" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading title="Our staffing approach" className="mb-16" />
        <Track steps={[
          ['Understand requirements', 'Role, skills, team, timeline and what success looks like.'],
          ['Identify suitable candidates', 'A focused search for people who fit the brief.'],
          ['Evaluate technical capabilities', 'Screening against the skills the work needs.'],
          ['Coordinate interviews', 'Scheduling and feedback handled for both sides.'],
          ['Support onboarding', 'Help through the first days, so new people settle in.'],
        ]} />
      </Section>

      <Section className="!pt-0">
        <Benefits title="Why teams staff this way" items={[
          ['Capacity when you need it', 'Add skills for a project phase without committing beyond it.'],
          ['Less time spent searching', 'Your managers see screened, relevant profiles only.'],
          ['A better fit', 'Culture and working style are considered alongside technical skill.'],
        ]} />
      </Section>

      <ServiceOutro slug="staffing-solutions" title="Tell us who you need on the team." text="Share the role, the skills and the timeline. We will come back with questions, then candidates." />
    </>
  )
}
