import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
  )
}

/** True only for mouse-driven devices whose user has not asked for less motion. */
export const useFinePointer = () =>
  useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
