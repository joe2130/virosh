import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { mainNav } from '@/data/navigation'
import { services } from '@/data/services'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { EASE } from '@/lib/motion'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const desktop = useMediaQuery('(min-width: 64rem)')
  const show = open && !desktop
  const panel = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!show) return
    setExpanded(false)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>('button')?.focus()
    return () => { document.documentElement.style.overflow = overflow }
  }, [show])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') return onClose()
    if (e.key !== 'Tab') return
    const items = [...panel.current!.querySelectorAll<HTMLElement>('a, button')]
    const edge = e.shiftKey ? items[0] : items.at(-1)
    if (document.activeElement === edge) {
      e.preventDefault()
      ;(e.shiftKey ? items.at(-1) : items[0])?.focus()
    }
  }

  // Tapping the link for the current page changes no route, so close explicitly.
  const closeOnLink = (e: React.MouseEvent) => { if ((e.target as Element).closest('a')) onClose() }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={onKeyDown}
          onClick={closeOnLink}
          className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-night text-paper"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.4, ease: EASE } }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div className="wrap flex h-[84px] shrink-0 items-center justify-between">
            <Link to="/" className="w-[128px]"><Logo tone="light" className="w-full" /></Link>
            <button type="button" aria-label="Close menu" onClick={onClose} className="-mr-2 grid size-12 place-items-center">
              <X aria-hidden className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap flex-1 py-4">
            <ul>
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.to}
                  className="border-b border-line-dark"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}
                >
                  <div className="flex items-center justify-between">
                    <Link to={item.to} className="flex-1 py-4 font-display text-[1.75rem] leading-tight font-bold tracking-tight">{item.label}</Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls="mobile-services"
                        aria-label={expanded ? 'Hide services' : 'Show services'}
                        onClick={() => setExpanded((x) => !x)}
                        className="-mr-2 grid size-12 place-items-center text-brand"
                      >
                        <ChevronDown aria-hidden className={`size-6 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {item.children && expanded && (
                      <motion.ul
                        id="mobile-services"
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        {services.map((s) => (
                          <li key={s.slug} className="last:pb-4">
                            <Link to={s.path} className="flex items-center gap-4 py-3 text-lg text-fog">
                              <s.icon aria-hidden className="size-5 text-brand" strokeWidth={1.7} />
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="wrap shrink-0 pt-4 pb-8">
            <Button to="/contact" className="w-full">Let's Talk</Button>
            <a href="mailto:sales@virosh.com" className="mt-5 inline-block text-fog">sales@virosh.com</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
