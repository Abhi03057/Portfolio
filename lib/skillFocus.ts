import { useSyncExternalStore } from 'react'

/* ─────────────────────────────────────────────
   "which skill is selected": the skills window sets it, the projects window
   dims every project that doesn't use it. a tiny shared store, like lib/os.ts.
   ───────────────────────────────────────────── */

export type SkillFocus = { skill: string; projects: string[] } | null

let state: SkillFocus = null
const listeners: Array<() => void> = []

export function setSkillFocus(next: SkillFocus) {
  state = next
  listeners.slice().forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.push(l)
  return () => {
    const i = listeners.indexOf(l)
    if (i >= 0) listeners.splice(i, 1)
  }
}

export function useSkillFocus(): SkillFocus {
  return useSyncExternalStore(subscribe, () => state, () => null)
}
