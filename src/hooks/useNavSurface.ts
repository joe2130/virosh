import { useEffect, useState } from 'react'

/** Reports whether the page has scrolled, and whether a dark or light section sits under the navbar. */
export function useNavSurface() {
  const [state, setState] = useState({ scrolled: false, dark: true })

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      let dark: boolean | null = null
      for (const el of document.querySelectorAll<HTMLElement>('[data-surface]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= 44 && r.bottom > 44) dark = el.dataset.surface === 'dark'
      }
      const scrolled = window.scrollY > 24
      setState((s) => {
        const next = { scrolled, dark: dark ?? s.dark }
        return next.dark === s.dark && next.scrolled === s.scrolled ? s : next
      })
    }
    const queue = () => { frame ||= requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', queue, { passive: true })
    // Page swaps change the document height, which is our cue to look again.
    const ro = new ResizeObserver(queue)
    ro.observe(document.body)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      ro.disconnect()
    }
  }, [])

  return state
}
