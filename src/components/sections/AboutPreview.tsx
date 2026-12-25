import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Reveal } from '@/components/ui/Reveal'
import { industries } from '@/data/industries'

export function AboutPreview() {
  return (
    <section data-surface="light" className="bg-paper py-24 lg:py-36">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label mb-5 text-brand-ink">Who we are</p>
          <AnimatedText text="More than technology. A partner in your progress." className="display-2 max-w-[15ch]" />
          <Reveal className="mt-14 lg:mt-20">
            <Picture
              name="about-team"
              alt="Five colleagues in discussion around a table in a wood-panelled workspace"
              className="aspect-[3/2] rounded-2xl"
              sizes="(min-width: 1024px) 56vw, 100vw"
              parallax
            />
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:pt-44">
          <Reveal>
            <p className="lede">
              Virosh Consulting Services partners with organisations to navigate evolving technology and business
              challenges. With over two decades of Information Technology experience, we bring together industry
              understanding, technical expertise, and people-focused solutions to help businesses adapt, innovate, and grow.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <h3 className="font-display text-lg font-bold">Industries we have supported</h3>
            <ul className="mt-4 grid grid-cols-2 border-t border-line">
              {industries.map((i) => (
                <li key={i.id} className="flex items-center gap-3 border-b border-line py-3.5 pr-2">
                  <i.icon aria-hidden className="size-5 shrink-0 text-brand-ink" strokeWidth={1.6} />
                  <span className="leading-snug">{i.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <Button to="/about" variant="dark">Discover Virosh</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
