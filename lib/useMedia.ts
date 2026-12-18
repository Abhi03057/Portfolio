import { useSyncExternalStore } from 'react'

/** SSR-safe matchMedia hook (false on the server and during hydration) */
export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

export const useIsMobile = () => useMedia('(max-width: 767px)')
