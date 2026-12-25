import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { contacts } from '@/data/company'
import { ContactForm } from './ContactForm'

export function ContactDetails() {
  return (
    <ul className="border-t border-line">
      {contacts.map((c) => (
        <li key={c.email} className="border-b border-line py-5">
          <p className="text-[0.98rem] text-muted">{c.label}</p>
          <a href={`mailto:${c.email}`} className="link-line font-display text-xl font-bold tracking-tight sm:text-2xl">{c.email}</a>
        </li>
      ))}
    </ul>
  )
}

export function ContactPreview() {
  return (
    <section data-surface="light" className="relative overflow-hidden bg-mist py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <SectionHeading title="Let's talk about your next move." className="mb-12 [&_h2]:max-w-[11ch]" />
          <ContactDetails />
        </div>
        <Reveal><ContactForm /></Reveal>
      </div>
    </section>
  )
}
