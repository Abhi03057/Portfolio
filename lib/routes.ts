import { certs, projects, type Cert, type Project } from './data'

/* ─────────────────────────────────────────────
   URLs for the project and certificate pages.
   slugs come from the titles in lib/data.ts, e.g. "DebateForge" -> /projects/debateforge
   ───────────────────────────────────────────── */

export const toSlug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const projectHref = (p: Pick<Project, 'title'>) => `/projects/${toSlug(p.title)}`
export const certHref = (c: Pick<Cert, 'title'>) => `/certs/${toSlug(c.title)}`

export const projectBySlug = (slug: string) => projects.filter((p) => toSlug(p.title) === slug)[0]
export const certBySlug = (slug: string) => certs.filter((c) => toSlug(c.title) === slug)[0]

/** previous / next item in the list, wrapping around at the ends */
export function neighbours<T>(list: T[], item: T): { prev: T; next: T } {
  const i = list.indexOf(item)
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  }
}
