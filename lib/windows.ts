import { useSyncExternalStore } from 'react'
import type { AppId, WindowApp } from './apps'
import { unlock, useOS } from './os'

/* ─────────────────────────────────────────────
   floating "pop-out" windows: which are open,
   where they are, and who is in front.
   ───────────────────────────────────────────── */

/** `arg` lets a section open a pop-out already showing something (e.g. a project's detail view) */
export type PopWin = { app: WindowApp; x: number; y: number; z: number; arg?: string }
type WState = { wins: PopWin[]; focused: WindowApp | null }

const INITIAL: WState = { wins: [], focused: null }
let state: WState = INITIAL
const listeners: Array<() => void> = []
let zTop = 200 // z-index of the front-most window (menu bar is 100, toast 500)
const returnTo: Partial<Record<WindowApp, HTMLElement | null>> = {}

function set(patch: Partial<WState>) {
  state = { ...state, ...patch }
  listeners.slice().forEach((l) => l())
}
function subscribe(l: () => void) {
  listeners.push(l)
  return () => {
    const i = listeners.indexOf(l)
    if (i >= 0) listeners.splice(i, 1)
  }
}
export function useWindows(): WState {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL)
}

export const POP_WIDTH = 680

export function openWin(app: WindowApp, arg?: string) {
  if (state.wins.some((w) => w.app === app)) {
    if (arg !== undefined) set({ wins: state.wins.map((w) => (w.app === app ? { ...w, arg } : w)) })
    focusWin(app)
    return
  }
  const n = state.wins.length
  const off = (n % 6) * 36
  const x = Math.max(12, Math.round((window.innerWidth - POP_WIDTH) / 2) - 60 + off)
  const y = 56 + off
  const el = document.activeElement
  returnTo[app] = el instanceof HTMLElement ? el : null
  zTop += 1
  const wins = state.wins.concat({ app, x, y, z: zTop, arg })
  set({ wins, focused: app })
  if (wins.length >= 4) unlock('multitask')
}

export function closeWin(app: WindowApp) {
  const wins = state.wins.filter((w) => w.app !== app)
  const front = wins.slice().sort((a, b) => b.z - a.z)[0]
  set({ wins, focused: state.focused === app ? (front ? front.app : null) : state.focused })
  const back = returnTo[app]
  returnTo[app] = null
  if (back) setTimeout(() => back.isConnected && back.focus({ preventScroll: true }), 0)
}

/** close whichever window is in front (Esc) */
export function closeTop(): boolean {
  const front = state.wins.slice().sort((a, b) => b.z - a.z)[0]
  if (!front) return false
  closeWin(front.app)
  return true
}

export function focusWin(app: WindowApp) {
  const w = state.wins.filter((x) => x.app === app)[0]
  if (!w) return
  if (state.focused === app && w.z === zTop) return
  zTop += 1
  set({ wins: state.wins.map((x) => (x.app === app ? { ...x, z: zTop } : x)), focused: app })
}

export function moveWin(app: WindowApp, x: number, y: number) {
  set({ wins: state.wins.map((w) => (w.app === app ? { ...w, x, y } : w)) })
}

/** clicking the page (not a window) un-focuses all windows */
export function blurWins() {
  if (state.focused !== null) set({ focused: null })
}

/**
 * the one "current app", used by BOTH the dock's active dot and the menu bar:
 * terminal keyboard focus > a focused pop-out window > whatever section is in view.
 */
export function useActiveApp(): AppId | 'desktop' {
  const { app, focusApp } = useOS()
  const { focused } = useWindows()
  return focusApp ?? focused ?? app
}
