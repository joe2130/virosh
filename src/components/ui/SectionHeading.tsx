import { AnimatedText } from './AnimatedText'
import { Reveal } from './Reveal'

interface Props {
  eyebrow?: string
  title: string
  text?: string
  dark?: boolean
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, text, dark, className = '', id }: Props) {
  return (
    <div className={className}>
      {eyebrow && <p className={`label mb-5 ${dark ? 'text-brand' : 'text-brand-ink'}`}>{eyebrow}</p>}
      <AnimatedText id={id} text={title} className="display-2 max-w-[17ch]" accent={dark ? 'text-brand' : 'text-brand-ink'} />
      {text && (
        <Reveal delay={0.15}>
          <p className={`lede mt-6 max-w-[56ch] ${dark ? 'text-fog' : 'text-muted'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
