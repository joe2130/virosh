import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section data-surface="dark" className="on-dark relative isolate grid min-h-svh items-center overflow-hidden bg-night pt-24 text-paper">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div className="wrap">
        <p className="label mb-6 text-brand">Error 404</p>
        <AnimatedText as="h1" immediate text="This page isn't here." className="display-1 max-w-[12ch]" />
        <p className="lede mt-7 max-w-[46ch] text-fog">The address may have changed, or the link may be out of date.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button to="/" className="w-full sm:w-auto">Back to Home</Button>
          <Button to="/services" variant="outline-light" className="w-full sm:w-auto">Explore Our Services</Button>
        </div>
      </div>
    </section>
  )
}
