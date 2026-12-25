import { AnimatedText } from '@/components/ui/AnimatedText'
import { Reveal } from '@/components/ui/Reveal'
import { company, values } from '@/data/company'

export function VisionMission() {
  return (
    <section data-surface="dark" className="on-dark relative isolate overflow-hidden bg-coal text-paper">
      <div aria-hidden className="grain absolute inset-0 -z-10" />
      <div className="wrap pt-24 lg:pt-36">
        <div id="vision" className="scroll-mt-28">
          <h2 className="label mb-6 text-brand">Our vision</h2>
          <AnimatedText as="p" text="Realizing success for you through *innovation and partnership.*" className="display-1 max-w-[17ch] font-display" />
        </div>

        <div id="mission" className="mt-20 grid scroll-mt-28 gap-6 border-t border-line-dark pt-10 lg:mt-28 lg:grid-cols-[1fr_2fr]">
          <h2 className="label pt-2 text-brand">Our mission</h2>
          <Reveal>
            <p className="max-w-[34ch] font-display text-[clamp(1.45rem,2.5vw,2.3rem)] leading-[1.28] font-semibold tracking-tight">{company.mission}</p>
          </Reveal>
        </div>

        <div id="values" className="mt-20 scroll-mt-28 lg:mt-28">
          <h2 className="label mb-8 text-brand">Core values</h2>
          <ul className="grid border-t border-line-dark sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.name}
                delay={i * 0.08}
                className="group flex gap-5 border-b border-line-dark py-7 sm:block sm:py-10 sm:pr-8 lg:border-b-0"
              >
                <img
                  src={v.figure}
                  alt=""
                  loading="lazy"
                  style={{ '--turn': `${v.turn}deg` } as React.CSSProperties}
                  className="size-14 shrink-0 rotate-(--turn) object-contain transition-[rotate] duration-700 ease-brand group-hover:rotate-0 sm:size-[4.75rem]"
                />
                <div>
                  <h3 className="display-3 sm:mt-7">{v.name}</h3>
                  <p className="mt-2 max-w-[28ch] text-fog">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-16 overflow-hidden border-t border-line-dark px-4 py-10 text-center font-display text-[clamp(1.9rem,8.1vw,8.6rem)] leading-none font-extrabold tracking-[-0.055em] whitespace-nowrap lg:mt-20 lg:py-14">
        You Think... <span className="text-brand">We Do IT !!</span>
      </p>
    </section>
  )
}
