import type { ReactNode } from 'react'
import type { AppId } from '@/lib/apps'

/* small original icons, drawn on a 32x32 grid with the site palette */
const O = '#1b1810' // outline

const terminal = (
  <>
    <rect x="3" y="5" width="26" height="22" rx="3" fill="#0b0b0c" stroke="#f2ecdf" strokeWidth="2" />
    <path d="M8 12l5 4-5 4" fill="none" stroke="#39d353" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 21h8" stroke="#ffb000" strokeWidth="2.6" strokeLinecap="round" />
  </>
)

const about = (
  <>
    <path d="M7 3h14l6 6v19a1.5 1.5 0 0 1-1.5 1.5h-18A1.5 1.5 0 0 1 6 28V4.5A1.5 1.5 0 0 1 7.5 3z" fill="#f6f1e4" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M21 3v6h6" fill="#d8cfb8" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M10 15h12M10 19h12M10 23h7" stroke="#a39b86" strokeWidth="2" strokeLinecap="round" />
  </>
)

const career = (
  <>
    <rect x="4" y="4" width="24" height="24" rx="3" fill="#f6f1e4" stroke={O} strokeWidth="2" />
    <circle cx="10" cy="11" r="2.2" fill="#39d353" stroke={O} strokeWidth="1.4" />
    <circle cx="10" cy="17" r="2.2" fill="#ffb000" stroke={O} strokeWidth="1.4" />
    <circle cx="10" cy="23" r="2.2" fill="#1d3f9c" stroke={O} strokeWidth="1.4" />
    <path d="M15 11h9M15 17h7M15 23h9" stroke="#3a352b" strokeWidth="2" strokeLinecap="round" />
  </>
)

const projects = (
  <>
    <path d="M3 9a2 2 0 0 1 2-2h8l3 3.5h11a2 2 0 0 1 2 2V25a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#e69a00" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M3 14h26v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#ffb000" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M13 17.5l-3 3 3 3M19 17.5l3 3-3 3" fill="none" stroke={O} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const skills = (
  <>
    <path d="M10 3v4M16 3v4M22 3v4M10 25v4M16 25v4M22 25v4M3 10h4M3 16h4M3 22h4M25 10h4M25 16h4M25 22h4" stroke="#a39b86" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="7" y="7" width="18" height="18" rx="2.5" fill="#1d3f9c" stroke={O} strokeWidth="2" />
    <rect x="12" y="12" width="8" height="8" rx="1.5" fill="#ffb000" stroke={O} strokeWidth="1.6" />
  </>
)

const trophies = (
  <>
    <path d="M9 4h14v8a7 7 0 0 1-14 0z" fill="#ffb000" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 7H4.5c0 5 2 7 5 7.5M23 7h4.5c0 5-2 7-5 7.5" fill="none" stroke={O} strokeWidth="2" strokeLinecap="round" />
    <path d="M16 19v4" stroke={O} strokeWidth="2.4" />
    <rect x="10" y="23" width="12" height="5" rx="1.5" fill="#e69a00" stroke={O} strokeWidth="2" />
    <path d="M16 8l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#ffe066" stroke={O} strokeWidth="1" strokeLinejoin="round" />
  </>
)

const mail = (
  <>
    <rect x="3" y="7" width="26" height="19" rx="2.5" fill="#f6f1e4" stroke={O} strokeWidth="2" />
    <path d="M4 9l12 9 12-9" fill="none" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <circle cx="26" cy="8" r="4" fill="#d1301f" stroke={O} strokeWidth="1.6" />
  </>
)

const resume = (
  <>
    <path d="M7 3h14l6 6v19a1.5 1.5 0 0 1-1.5 1.5h-18A1.5 1.5 0 0 1 6 28V4.5A1.5 1.5 0 0 1 7.5 3z" fill="#f6f1e4" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M21 3v6h6" fill="#d8cfb8" stroke={O} strokeWidth="2" strokeLinejoin="round" />
    <path d="M10 13h8" stroke="#a39b86" strokeWidth="2" strokeLinecap="round" />
    <rect x="4" y="18" width="19" height="8" rx="1.5" fill="#d1301f" stroke={O} strokeWidth="1.8" />
    <text x="13.5" y="24.2" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#f6f1e4" fontFamily="monospace">PDF</text>
  </>
)

const ICONS: Record<AppId, ReactNode> = { terminal, about, career, projects, skills, trophies, mail, resume }

export default function DockIcon({ app }: { app: AppId }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
      {ICONS[app]}
    </svg>
  )
}
