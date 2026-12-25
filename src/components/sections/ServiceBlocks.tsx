import { ArrowRight, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { getService, type ServiceSlug } from '@/data/services'
import { ContactCTA } from './ContactCTA'

export function Section({ tone = 'paper', children, className = '' }: { tone?: 'paper' | 'mist' | 'night' | 'coal'; children: ReactNode; className?: string }) {
  const dark = tone === 'night' || tone === 'coal'
  const bg = { paper: 'bg-paper', mist: 'bg-mist', night: 'bg-night text-paper on-dark', coal: 'bg-coal text-paper on-dark' }[tone]
  return (
    <section data-surface={dark ? 'dark' : 'light'} className={`relative ${bg} py-24 lg:py-32 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  )
}

/** Text half of a service hero. The visual half differs on every page. */
export function HeroCopy({ slug, title, text, tone = 'dark' }: { slug: ServiceSlug; title: string; text: string; tone?: 'dark' | 'light' | 'green' }) {
  const service = getService(slug)
  const muted = { dark: 'text-fog', light: 'text-muted', green: 'text-ink/85' }[tone]
  return (
    <div>
      <Reveal immediate y={12}>
        <p className={`label mb-6 flex items-center gap-3 ${tone === 'dark' ? 'text-brand' : tone === 'light' ? 'text-brand-ink' : 'text-ink'}`}>
          <service.icon aria-hidden className="size-5" strokeWidth={1.8} /> {service.name}
        </p>
      </Reveal>
      <AnimatedText as="h1" immediate delay={0.1} text={title} accent={tone === 'dark' ? 'text-brand' : 'text-brand-ink'} className="display-1" />
      <Reveal immediate delay={0.4}><p className={`lede mt-7 max-w-[50ch] ${muted}`}>{text}</p></Reveal>
      <Reveal immediate delay={0.55} className="mt-9">
        <Button to={`/contact?service=${slug}`} variant={tone === 'dark' ? 'primary' : 'dark'} className="w-full sm:w-auto">Discuss your requirements</Button>
      </Reveal>
    </div>
  )
}

export function DarkHero({ children, visual }: { children: ReactNode; visual: ReactNode }) {
  return (
    <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-night text-paper">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div aria-hidden className="grain absolute inset-0 -z-10" />
      <div className="wrap grid items-center gap-12 pt-36 pb-20 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:pt-32 lg:pb-16">
        {children}
        <Reveal immediate delay={0.3} y={40} className="mx-auto w-full max-w-[36rem]">{visual}</Reveal>
      </div>
    </section>
  )
}

export function Overview({ title, children, image, flip }: { title: string; children: ReactNode; image?: ServiceSlug; flip?: boolean }) {
  const s = image && getService(image)
  return (
    <div className={s ? 'grid items-center gap-12 lg:grid-cols-2 lg:gap-20' : 'grid gap-8 lg:grid-cols-2 lg:gap-20'}>
      {s && (
        <Reveal className={flip ? 'lg:order-2' : ''}>
          <Picture name={s.image} alt={s.imageAlt} className="aspect-[4/3] rounded-2xl" sizes="(min-width: 1024px) 50vw, 100vw" parallax />
        </Reveal>
      )}
      <div className={s ? '' : 'contents'}>
        <SectionHeading title={title} />
        <Reveal className={`lede space-y-5 text-muted ${s ? 'mt-7' : 'lg:pt-2'}`}>{children}</Reveal>
      </div>
    </div>
  )
}

export function Benefits({ title, items, dark }: { title: string; items: [string, string][]; dark?: boolean }) {
  return (
    <>
      <SectionHeading dark={dark} title={title} className="mb-14" />
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([h, t], i) => (
          <Reveal as="li" key={h} delay={i * 0.08} className={`border-t-2 pt-6 ${dark ? 'border-brand' : 'border-ink'}`}>
            <h3 className="display-3">{h}</h3>
            <p className={`mt-3 max-w-[40ch] ${dark ? 'text-fog' : 'text-muted'}`}>{t}</p>
          </Reveal>
        ))}
      </ul>
    </>
  )
}

export type Step = [title: string, text: string]

/** Steps on a shared track: across on desktop, down on mobile. */
export function Track({ steps, dark }: { steps: Step[]; dark?: boolean }) {
  return (
    <ol className="grid lg:auto-cols-fr lg:grid-flow-col">
      {steps.map(([h, t], i) => (
        <Reveal as="li" key={h} delay={i * 0.1} className="group relative pb-10 pl-10 last:pb-0 lg:pt-12 lg:pr-7 lg:pb-0 lg:pl-0">
          <span aria-hidden className={`absolute top-3 bottom-0 left-[7px] w-px group-last:hidden lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full lg:group-last:block ${dark ? 'bg-white/25' : 'bg-ink/30'}`} />
          <span aria-hidden className={`absolute top-1.5 left-0 size-[15px] rounded-full border-2 transition-colors duration-500 group-hover:bg-brand lg:top-0 ${dark ? 'border-brand bg-night' : 'border-brand-ink bg-paper'}`} />
          <span className={`font-display text-sm font-bold ${dark ? 'text-brand' : 'text-brand-ink'}`}>0{i + 1}</span>
          <h3 className="display-3 mt-1">{h}</h3>
          <p className={`mt-2.5 max-w-[34ch] ${dark ? 'text-fog' : 'text-muted'}`}>{t}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function CheckList({ items, dark, className = '' }: { items: string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={className}>
      {items.map((x) => (
        <li key={x} className={`flex items-start gap-3 border-b py-3.5 ${dark ? 'border-line-dark' : 'border-line'}`}>
          <Check aria-hidden className={`mt-1 size-4.5 shrink-0 ${dark ? 'text-brand' : 'text-brand-ink'}`} strokeWidth={2.4} /> {x}
        </li>
      ))}
    </ul>
  )
}

export function ServiceOutro({ slug, title, text }: { slug: ServiceSlug; title: string; text: string }) {
  return (
    <>
      <Section tone="mist" className="!py-20 lg:!py-24">
        <h2 className="font-display text-3xl font-bold tracking-tight">Related services</h2>
        <ul className="mt-8 border-t border-line">
          {getService(slug).related.map(getService).map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link to={s.path} className="group grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_1.4fr_auto]">
                <span className="flex items-center gap-4 font-display text-xl font-bold tracking-tight">
                  <s.icon aria-hidden className="size-5 shrink-0 text-brand-ink" strokeWidth={1.8} /> {s.name}
                </span>
                <span className="text-muted">{s.short}</span>
                <ArrowRight aria-hidden className="hidden size-5 transition-transform duration-500 ease-brand group-hover:translate-x-2 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCTA title={title} text={text} primary={{ label: 'Start a Conversation', to: `/contact?service=${slug}` }} secondary={{ label: 'All Services', to: '/services' }} />
    </>
  )
}
