import type { Cert } from './data'

/* ─────────────────────────────────────────────
   how each certificate is drawn in the trophies/ window.
   nothing here adds facts: the style is picked from the issuer / title that
   already exist in lib/data.ts. unknown issuers get a plain medal.
   ───────────────────────────────────────────── */

export type TrophyKind = 'hex' | 'rosette' | 'cup' | 'shield' | 'medal'

/**
 * issuer / type  →  trophy style
 *  - job simulation (Forage)        → hexagon badge   (an "access badge")
 *  - hackathon participation        → rosette ribbon  (a participation rosette, not a podium medal)
 *  - Udemy bootcamp (100 Days)      → trophy cup      (the long-haul one)
 *  - Coursera / Meta                → shield crest
 *  - NPTEL (IIT)                    → star medal on a ribbon
 */
export function kindFor(c: Pick<Cert, 'issuer' | 'title' | 'sub'>): TrophyKind {
  const t = `${c.issuer} ${c.title} ${c.sub}`.toLowerCase()
  if (/simulation|forage/.test(t)) return 'hex'
  if (/hackathon|\bsih\b/.test(t)) return 'rosette'
  if (/udemy|bootcamp/.test(t)) return 'cup'
  if (/coursera|meta/.test(t)) return 'shield'
  return 'medal'
}

/** small label under the issuer, taken from words already in the title (no invented categories) */
export function typeFor(c: Pick<Cert, 'issuer' | 'title' | 'sub'>): string {
  const t = `${c.issuer} ${c.title}`.toLowerCase()
  if (/simulation/.test(t)) return 'job simulation'
  if (/hackathon/.test(t)) return 'hackathon'
  return 'course'
}

export const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

/** "drive.google.com" for a link, so the button says where it goes */
export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
