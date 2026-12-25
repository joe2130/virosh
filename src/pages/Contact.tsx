import { ContactForm } from '@/components/sections/ContactForm'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Reveal } from '@/components/ui/Reveal'
import { contacts } from '@/data/company'

export default function Contact() {
  return (
    <>
      <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night pt-36 pb-64 text-paper lg:pt-44 lg:pb-72">
        <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
        <div aria-hidden className="a-glow absolute -top-40 right-[-8%] -z-10 size-[820px] rounded-full bg-[radial-gradient(closest-side,rgb(130_169_35/0.38),transparent)]" />
        <div className="wrap">
          <Reveal immediate y={12}><p className="label mb-6 text-brand">Contact</p></Reveal>
          <AnimatedText as="h1" immediate delay={0.1} text="Every great partnership starts with *a conversation.*" className="display-1 max-w-[15ch]" />
          <Reveal immediate delay={0.4}>
            <p className="lede mt-7 max-w-[50ch] text-fog">Tell us what you're looking to achieve. Our team would love to understand your requirements.</p>
          </Reveal>
        </div>
      </section>

      <section data-surface="light" className="relative bg-mist pb-24 lg:pb-36">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal immediate delay={0.5} className="relative -mt-48 self-start rounded-2xl shadow-[0_40px_90px_-40px_rgb(20_30_20/0.45)]">
            <h2 className="sr-only">Send an enquiry</h2>
            <ContactForm full />
          </Reveal>
          <div className="lg:pt-16">
            <h2 className="font-display text-3xl font-bold tracking-tight">Or write to us directly</h2>
            <ul className="mt-8 border-t border-line">
              {contacts.map((c) => (
                <li key={c.email} className="border-b border-line py-6">
                  <h3 className="font-semibold">{c.label}</h3>
                  <p className="text-[0.98rem] text-muted">{c.note}</p>
                  <a href={`mailto:${c.email}`} className="link-line mt-2 inline-block font-display text-xl font-bold tracking-tight">{c.email}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
