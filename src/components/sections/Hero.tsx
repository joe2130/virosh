import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { HeroVisual } from '@/components/visuals/HeroVisual'

const strip = ['Staffing', 'Software Development', 'Quality Engineering', 'Learning Solutions']

function Ticker() {
  const run = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[0, 1, 2].flatMap((n) =>
        strip.map((s) => (
          <li key={n + s} aria-hidden={n > 0 || undefined} className="label flex items-center text-paper/85">
            <span className="px-8 whitespace-nowrap lg:px-12">{s}</span>
            <span aria-hidden className="h-4 w-px rotate-[24deg] bg-brand" />
          </li>
        )),
      )}
    </ul>
  )
  return (
    <div className="marquee relative overflow-hidden border-t border-line-dark py-5">
      <div className="a-marquee flex w-max">{run(false)}{run(true)}</div>
    </div>
  )
}

export function Hero() {
  return (
    <section data-surface="dark" className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-night text-paper">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="a-glow absolute top-[-10%] right-[-12%] size-[min(1000px,120vw)] rounded-full bg-[radial-gradient(closest-side,rgb(130_169_35/0.32),transparent)]" />
        <div className="grid-lines absolute inset-0" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="wrap grid flex-1 items-center gap-12 pt-32 pb-14 lg:grid-cols-[55fr_45fr] lg:gap-6 lg:pt-28 lg:pb-10">
        <div>
          <Reveal immediate y={12}><p className="label mb-6 text-brand">Virosh Consulting Services</p></Reveal>
          <AnimatedText
            as="h1"
            immediate
            delay={0.1}
            text="Technology that *moves your business forward.*"
            accent="bg-gradient-to-r from-brand to-[#dcf29a] bg-clip-text text-transparent"
            className="display-1"
          />
          <Reveal immediate delay={0.5}>
            <p className="lede mt-7 max-w-[52ch] text-fog">
              From technology consulting and software development to skilled talent and quality engineering, we help
              businesses turn complex challenges into meaningful progress.
            </p>
          </Reveal>
          <Reveal immediate delay={0.65} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/services" className="w-full sm:w-auto">Explore Our Services</Button>
            <Button to="/contact" variant="outline-light" className="w-full sm:w-auto">Let's Talk</Button>
          </Reveal>
          <Reveal immediate delay={0.8}>
            <p className="mt-9 border-l-2 border-brand pl-4 text-paper/85">Over two decades of IT experience</p>
          </Reveal>
        </div>
        <div className="mx-auto w-full max-w-[25rem] sm:max-w-[34rem] lg:max-w-[min(100%,calc((100svh-13.5rem)*0.8))]">
          <HeroVisual />
        </div>
      </div>
      <Ticker />
    </section>
  )
}
