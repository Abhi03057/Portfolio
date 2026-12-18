/* ─────────────────────────────────────────────
   the "apps" of abhyuday_os.
   one registry feeds the dock, the menu bar, the window frames
   and the pop-out windows, so they can never disagree.
   ───────────────────────────────────────────── */

export type AppId = 'terminal' | 'about' | 'career' | 'projects' | 'skills' | 'trophies' | 'mail' | 'resume'

/** apps that can be shown in a window (resume is just a file download) */
export type WindowApp = Exclude<AppId, 'resume'>

export type AppInfo = {
  /** name shown in the menu bar and the dock tooltip */
  label: string
  /** text in the window title bar */
  title: string
  /** id of the page section this app lives in (none for resume) */
  section?: string
}

export const APPS: Record<AppId, AppInfo> = {
  terminal: { label: 'terminal', title: "terminal — try 'help'", section: 'terminal' },
  about: { label: 'about.txt', title: 'about.txt', section: 'about' },
  career: { label: 'career.log', title: 'career.log', section: 'experience' },
  projects: { label: 'projects/', title: 'projects/', section: 'projects' },
  skills: { label: 'skills.app', title: 'skills.app', section: 'skills' },
  trophies: { label: 'trophies/', title: 'trophies/', section: 'certs' },
  mail: { label: 'mail.app', title: 'mail.app', section: 'contact' },
  resume: { label: 'resume.pdf', title: 'resume.pdf' },
}

/** left-to-right order in the dock */
export const DOCK_ORDER: AppId[] = ['terminal', 'about', 'career', 'projects', 'skills', 'trophies', 'mail', 'resume']

/** page section id -> app (used by the scroll-spy). the hero is the "desktop". */
export const SECTION_TO_APP: Record<string, AppId | 'desktop'> = {
  hero: 'desktop',
  terminal: 'terminal',
  about: 'about',
  experience: 'career',
  projects: 'projects',
  skills: 'skills',
  certs: 'trophies',
  contact: 'mail',
}

export function appLabel(app: AppId | 'desktop'): string {
  return app === 'desktop' ? 'desktop' : APPS[app].label
}
