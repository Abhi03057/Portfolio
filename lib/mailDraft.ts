import { useSyncExternalStore } from 'react'

/* ─────────────────────────────────────────────
   "prefill the compose window": the terminal's `hire abhyuday` sets a subject,
   every mail.app instance (page + pop-out) picks it up. a tiny shared store, like lib/skillFocus.ts.
   `id` changes on every request so asking for the same subject twice still counts.
   ───────────────────────────────────────────── */

export type MailDraft = { id: number; subject: string }

let state: MailDraft = { id: 0, subject: '' }
const listeners: Array<() => void> = []

export function prefillMail(subject: string) {
  state = { id: state.id + 1, subject }
  listeners.slice().forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.push(l)
  return () => {
    const i = listeners.indexOf(l)
    if (i >= 0) listeners.splice(i, 1)
  }
}

export function useMailDraft(): MailDraft {
  return useSyncExternalStore(subscribe, () => state, () => state)
}
