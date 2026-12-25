import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '@/data/services'

/** One cell of the ruled services grid. */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <Link
      to={service.path}
      className="group relative -mt-px -ml-px flex h-full flex-col overflow-hidden border border-line-dark bg-night p-7 transition-[transform,border-color,background-color] duration-500 ease-brand hover:z-10 hover:-translate-y-1.5 hover:border-brand hover:bg-coal focus-visible:z-10 focus-visible:border-brand sm:p-9"
    >
      <span
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgb(166_206_57/0.3)_1px,transparent_1px)] bg-[size:16px_16px] opacity-0 transition-opacity duration-700 [mask-image:linear-gradient(225deg,#000,transparent_55%)] group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between">
        <span className="grid size-13 place-items-center rounded-lg border border-line-dark text-brand transition-[box-shadow,background-color,color] duration-500 group-hover:bg-brand group-hover:text-ink group-hover:shadow-[0_0_44px_rgb(166_206_57/0.5)]">
          <Icon aria-hidden className="size-6" strokeWidth={1.6} />
        </span>
        <span aria-hidden className="font-display text-sm font-semibold text-fog">{service.number}</span>
      </div>
      <div className="relative mt-10 flex flex-1 flex-col lg:mt-20">
        <h3 className="display-3 text-paper">{service.name}</h3>
        <p className="mt-3 text-fog">{service.summary}</p>
        <ArrowRight aria-hidden className="mt-auto box-content size-5 pt-6 text-brand transition-transform duration-500 ease-brand group-hover:translate-x-3" />
      </div>
    </Link>
  )
}
