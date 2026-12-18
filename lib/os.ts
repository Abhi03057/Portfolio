import { useSyncExternalStore } from 'react'
import type { AppId } from './apps'

/* ─────────────────────────────────────────────
   tiny global store for the fake OS:
   sfx toggle, secrets counter, toast, boot flag
   ───────────────────────────────────────────── */

export type SecretId =
  | 'mystery'
  | 'poke'
  | 'carry'
  | 'todo'
  | 'logo'
  | 'sudo'
  | 'chai'
  | 'rmrf'
  | 'hire'
  | 'multitask'
  | 'captain'

export const SECRETS: Record<SecretId, { title: string; msg: string }> = {
  mystery: { title: 'curiosity killed the cat', msg: 'the cat is fine. the file was empty.' },
  poke: { title: 'assault on a cup', msg: 'you poked kadak 5 times. he is now dizzy.' },
  carry: { title: 'cup carrier', msg: 'you picked up kadak. mind the chai.' },
  todo: { title: 'inbox zero (almost)', msg: 'every todo ticked. surely nothing will break.' },
  logo: { title: 'have you tried', msg: 'turning it off and on again? (reload the page)' },
  sudo: { title: 'root of all evil', msg: 'you tried sudo. kadak has been notified.' },
  chai: { title: 'the magic word', msg: 'you said chai. kadak heard it from across the room.' },
  rmrf: { title: 'brave (and wrong)', msg: 'you tried to delete everything. nothing was load-bearing.' },
  hire: { title: 'best decision today', msg: 'you typed the hire command. the contact form is open.' },
  multitask: { title: 'multitasking king', msg: '4 windows open at once. your cpu is fine. it is not a real cpu.' },
  captain: { title: 'captain of deploys', msg: 'you honked at the ship three times. it shipped anyway.' },
}
export const SECRETS_TOTAL = Object.keys(SECRETS).length

type Toast = { id: number; title: string; msg: string }

export type KadakReaction = 'chai' | 'sudo' | 'hire'

export type OSState = {
  ready: boolean // boot screen finished, desktop visible
  sfx: boolean
  secrets: SecretId[]
  app: AppId | 'desktop' // derived from scroll position
  focusApp: AppId | null // set while a window (the terminal) has keyboard focus; wins over `app`
  toast: Toast | null
  kadak: { id: number; kind: KadakReaction } | null // last thing the mascot should react to
}

const INITIAL: OSState = {
  ready: false,
  sfx: false,
  secrets: [],
  app: 'desktop',
  focusApp: null,
  toast: null,
  kadak: null,
}

let state: OSState = INITIAL
const listeners: Array<() => void> = []

function set(patch: Partial<OSState>) {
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

export function useOS(): OSState {
  return useSyncExternalStore(subscribe, () => state, () => INITIAL)
}

/* ── persistence (all wrapped: storage can throw in private windows) ── */
const LS_SFX = 'abhyuday_os_sfx'
const LS_SECRETS = 'abhyuday_os_secrets'

export function hydrateOS() {
  try {
    const sfx = localStorage.getItem(LS_SFX) === '1'
    const raw = localStorage.getItem(LS_SECRETS)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    const secrets = Array.isArray(parsed)
      ? (parsed.filter((s) => typeof s === 'string' && s in SECRETS) as SecretId[])
      : []
    set({ sfx, secrets })
  } catch {
    /* storage unavailable: fine, start fresh */
  }
}

export function setReady() {
  if (!state.ready) set({ ready: true })
}

export function setApp(app: AppId | 'desktop') {
  if (state.app !== app) set({ app })
}

export function setFocusApp(focusApp: AppId | null) {
  if (state.focusApp !== focusApp) set({ focusApp })
}

/** ask the mascot to react (speech bubble + hop) */
export function kadakReact(kind: KadakReaction) {
  set({ kadak: { id: Date.now() + Math.random(), kind } })
}

export function toggleSfx() {
  const sfx = !state.sfx
  set({ sfx })
  try {
    localStorage.setItem(LS_SFX, sfx ? '1' : '0')
  } catch {
    /* ignore */
  }
  playSound('toggle')
}

export function showToast(title: string, msg: string) {
  set({ toast: { id: Date.now() + Math.random(), title, msg } })
}

/** returns true if this was a NEW secret */
export function unlock(id: SecretId): boolean {
  if (state.secrets.indexOf(id) >= 0) return false
  const secrets = state.secrets.concat(id)
  set({ secrets })
  try {
    localStorage.setItem(LS_SECRETS, JSON.stringify(secrets))
  } catch {
    /* ignore */
  }
  showToast(`secret unlocked: ${SECRETS[id].title}`, SECRETS[id].msg)
  playSound('unlock')
  return true
}

/* ── sound: a few synthesized blips, nothing downloaded ── */
type SoundKind = 'click' | 'toggle' | 'pop' | 'unlock' | 'key' | 'horn' | 'ding'
let audioCtx: AudioContext | null = null

function blip(freq: number, at: number, dur: number, type: OscillatorType, gain = 0.05) {
  if (!audioCtx) return
  const osc = audioCtx.createOscillator()
  const g = audioCtx.createGain()
  const t0 = audioCtx.currentTime + at
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g)
  g.connect(audioCtx.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

export function playSound(kind: SoundKind) {
  if (!state.sfx || typeof window === 'undefined') return
  try {
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      audioCtx = new Ctor()
    }
    if (audioCtx.state === 'suspended') void audioCtx.resume()
    switch (kind) {
      case 'click':
        blip(660, 0, 0.06, 'square')
        break
      case 'key':
        blip(1400 + Math.random() * 300, 0, 0.018, 'square', 0.02)
        break
      case 'toggle':
        blip(520, 0, 0.07, 'square')
        blip(780, 0.07, 0.09, 'square')
        break
      case 'pop':
        blip(320, 0, 0.05, 'triangle', 0.08)
        blip(540, 0.04, 0.08, 'triangle', 0.08)
        break
      case 'horn': // soft two-note ship horn
        blip(196, 0, 0.2, 'triangle', 0.05)
        blip(247, 0.17, 0.32, 'triangle', 0.05)
        break
      case 'ding': // soft lightbulb ding
        blip(1319, 0, 0.28, 'sine', 0.05)
        blip(1760, 0.09, 0.34, 'sine', 0.03)
        break
      case 'unlock':
        blip(523, 0, 0.1, 'square')
        blip(659, 0.1, 0.1, 'square')
        blip(784, 0.2, 0.18, 'square')
        break
    }
  } catch {
    /* audio blocked: silently ignore */
  }
}
