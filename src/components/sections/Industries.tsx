import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { industries } from '@/data/industries'

export function Industries() {
  const [active, setActive] = useState(0)
  return (
    <section data-surface="light" className="bg-mist py-24 lg:py-36">
      <div className="wrap">
        <SectionHeading eyebrow="Industries we understand" title="Technology solutions for diverse business landscapes." className="mb-14 lg:mb-20 [&_h2]:max-w-[20ch]" />

        {/* Desktop: panels that open on hover or focus */}
        <Reveal className="hidden h-[520px] gap-2 lg:flex">
          {industries.map((ind, i) => {
            const open = i === active
            return (
              <Link
                key={ind.id}
                to={`/industries#${ind.id}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${ind.name}: ${ind.short}`}
                className="group relative min-w-0 overflow-hidden rounded-xl text-paper transition-[flex-grow] duration-700 ease-brand"
                style={{ flex: `${open ? 5.5 : 1} 1 0%` }}
              >
                <Picture
                  name={ind.image}
                  alt=""
                  sizes="45vw"
                  className="!absolute inset-y-0 left-1/2 w-[780px] -translate-x-1/2"
                  imgClassName={`transition-opacity duration-700 ${open ? '' : 'opacity-55'}`}
                />
                <span className={`absolute inset-0 bg-[linear-gradient(to_top,#101310,rgb(16_19_16/0.35)_45%,rgb(16_19_16/0.3))] transition-opacity duration-500 ${open ? 'opacity-95' : 'opacity-85'}`} />
                <ind.icon aria-hidden className="absolute top-6 left-6 size-6 text-brand" strokeWidth={1.6} />
                <span
                  className={`absolute bottom-6 left-1/2 origin-left -rotate-90 font-display text-lg font-bold whitespace-nowrap transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100 delay-200'}`}
                >
                  {ind.name}
                </span>
                <span className={`absolute bottom-7 left-7 w-[340px] transition-opacity duration-500 ${open ? 'opacity-100 delay-200' : 'opacity-0'}`}>
                  <span className="block font-display text-3xl font-bold tracking-tight">{ind.name}</span>
                  <span className="mt-2 block text-paper/85">{ind.short}</span>
                  <ArrowRight aria-hidden className="mt-4 size-5 text-brand" />
                </span>
              </Link>
            )
          })}
        </Reveal>

        {/* Touch and small screens: everything visible, nothing hidden behind hover */}
        <ul className="grid gap-x-5 sm:grid-cols-2 lg:hidden">
          {industries.map((ind) => (
            <Reveal as="li" key={ind.id} className="border-t border-line">
              <Link to={`/industries#${ind.id}`} className="flex items-center gap-4 py-4">
                <Picture name={ind.image} alt="" sizes="96px" className="size-24 shrink-0 rounded-lg" />
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold tracking-tight">{ind.name}</span>
                  <span className="mt-1 block text-[0.98rem] leading-snug text-muted">{ind.short}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
