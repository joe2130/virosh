import { Link } from 'react-router-dom'
import { AnimatedText } from '@/components/ui/AnimatedText'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { company, contacts } from '@/data/company'
import { footerNav } from '@/data/navigation'

export function Footer() {
  return (
    <footer data-surface="dark" className="on-dark relative overflow-hidden bg-night text-paper">
      <div className="wrap relative pt-20 pb-10 lg:pt-28">
        <div className="flex flex-col gap-10 border-b border-line-dark pb-16 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
          <AnimatedText text="Your next business milestone *starts here.*" className="display-1 max-w-[13ch]" />
          <Button to="/contact" className="w-full sm:w-auto">Let's Connect</Button>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1.1fr_0.8fr_1.2fr] lg:py-20">
          <Link to="/" className="col-span-2 block w-[170px] self-start md:col-span-4 lg:col-span-1">
            <Logo tone="light" className="w-full" />
          </Link>
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="font-display font-bold">{group.title}</h3>
              <ul className="mt-4 space-y-1">
                {group.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="inline-block py-1 text-fog transition-colors hover:text-brand">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 xs:col-span-1">
            <h3 className="font-display font-bold">Contact</h3>
            <ul className="mt-4 space-y-1">
              {contacts.map((c) => (
                <li key={c.email}><a href={`mailto:${c.email}`} className="inline-block py-1 text-fog transition-colors hover:text-brand">{c.email}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line-dark pt-8 text-[0.95rem] text-fog sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg font-bold text-paper">{company.tagline}</p>
          <p>Copyright © 2026 {company.name}.</p>
        </div>
      </div>
    </footer>
  )
}
