import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown, Menu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { mainNav } from '@/data/navigation'
import { services } from '@/data/services'
import { useNavSurface } from '@/hooks/useNavSurface'
import { EASE } from '@/lib/motion'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const { pathname } = useLocation()
  const { scrolled, dark: surfaceDark } = useNavSurface()
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const timer = useRef<number>(undefined)
  const chevron = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const dark = surfaceDark || mega

  useEffect(() => {
    window.clearTimeout(timer.current) // a pending hover would reopen the menu
    setMega(false)
    setMobile(false)
  }, [pathname])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const hover = (open: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMega(open), open ? 90 : 220)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-brand ${scrolled ? 'px-3 pt-3 sm:px-5' : ''} ${dark ? 'on-dark' : ''}`}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && mega) { setMega(false); chevron.current?.focus() }
        }}
        onBlur={(e) => { if (mega && !e.currentTarget.contains(e.relatedTarget as Node | null) && e.relatedTarget) setMega(false) }}
      >
        <div
          className={`relative mx-auto border transition-[max-width,background-color,border-color,border-radius] duration-500 ease-brand ${
            scrolled ? 'max-w-[1280px] rounded-xl backdrop-blur-xl' : 'max-w-[1440px] rounded-none border-transparent'
          } ${
            mega
              ? `bg-night ${scrolled ? 'border-line-dark' : ''}`
              : scrolled
                ? dark ? 'border-line-dark bg-night/80' : 'border-line bg-white/85'
                : ''
          }`}
        >
          <div
            className={`flex items-center justify-between transition-[height,padding] duration-500 ease-brand ${
              scrolled ? 'h-[68px] px-4 sm:px-6' : 'h-[84px] px-[clamp(1.25rem,4.4vw,4rem)]'
            }`}
          >
            <Link to="/" className="relative block w-[128px] shrink-0 lg:w-[156px]" aria-label="Virosh Consulting Services, home">
              <Logo tone="light" className={`w-full transition-opacity duration-300 ${dark ? '' : 'opacity-0'}`} />
              <Logo tone="color" className={`absolute inset-0 w-full transition-opacity duration-300 ${dark ? 'opacity-0' : ''}`} />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className={`flex items-center gap-1 text-[0.98rem] font-medium transition-colors duration-300 ${dark ? 'text-paper' : 'text-ink'}`}>
                {mainNav.map((item) => (
                  <li
                    key={item.to}
                    className="flex items-center"
                    onPointerEnter={item.children ? hover(true) : undefined}
                    onPointerLeave={item.children ? hover(false) : undefined}
                  >
                    <NavLink to={item.to} end={item.to === '/'} className={`group relative py-3 pl-4 ${item.children ? 'pr-1' : 'pr-4'}`}>
                      {({ isActive }) => (
                        <span className="relative">
                          {item.label}
                          <span
                            aria-hidden
                            className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left bg-brand transition-transform duration-500 ease-brand group-hover:scale-x-100 ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                          />
                        </span>
                      )}
                    </NavLink>
                    {item.children && (
                      <button
                        ref={chevron}
                        type="button"
                        aria-expanded={mega}
                        aria-controls="services-menu"
                        aria-label={mega ? 'Close services menu' : 'Open services menu'}
                        onClick={() => { window.clearTimeout(timer.current); setMega((o) => !o) }}
                        className="grid size-8 place-items-center"
                      >
                        <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:block">
              <Button to="/contact" size="sm" variant={dark ? 'primary' : 'dark'}>Let's Talk</Button>
            </div>

            <button
              ref={menuButton}
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
              className={`-mr-2 grid size-12 place-items-center lg:hidden ${dark ? 'text-paper' : 'text-ink'}`}
            >
              <Menu aria-hidden className="size-6" />
            </button>
          </div>

          <AnimatePresence>
            {mega && (
              <motion.div
                id="services-menu"
                className="on-dark absolute inset-x-0 top-full hidden pt-2 lg:block"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
                transition={{ duration: 0.4, ease: EASE }}
                onPointerEnter={hover(true)}
                onPointerLeave={hover(false)}
              >
                <div className="mx-auto grid max-w-[1100px] grid-cols-[1fr_2.5fr] overflow-hidden rounded-xl border border-line-dark bg-night text-paper shadow-[0_30px_80px_rgb(0_0_0/0.45)]">
                  <div className="flex flex-col justify-between bg-coal p-8">
                    <p className="font-display text-2xl leading-snug font-bold tracking-tight">Six services that work together.</p>
                    <Link to="/services" className="group inline-flex items-center gap-2 font-semibold text-brand">
                      All services
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-1 p-4">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link to={s.path} className="group flex gap-4 rounded-lg p-4 transition-colors hover:bg-coal">
                          <s.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.7} />
                          <span>
                            <span className="block font-semibold">{s.name}</span>
                            <span className="block text-[0.93rem] leading-snug text-fog">{s.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      <MobileMenu open={mobile} onClose={() => { setMobile(false); menuButton.current?.focus() }} />
    </>
  )
}
