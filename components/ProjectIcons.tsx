import type { ReactNode } from 'react'
import type { IconKind } from '@/lib/projectMeta'

/* original file / app icons on a 40x40 grid, site palette. each project gets its own glyph. */
const O = '#1b1810'
const BLUE = '#2f55c8'

/** a tiny app window: title bar with three dots */
const AppBase = ({ children }: { children: ReactNode }) => (
  <>
    <rect x="3" y="5" width="34" height="30" rx="3" fill={O} stroke="#f2ecdf" strokeWidth="2" />
    <path d="M4 12V8a2 2 0 0 1 2-2h28a2 2 0 0 1 2 2v4z" fill="#3a352b" />
    <circle cx="8.5" cy="9" r="1.3" fill="#d1301f" />
    <circle cx="13" cy="9" r="1.3" fill="#ffb000" />
    <circle cx="17.5" cy="9" r="1.3" fill="#39d353" />
    {children}
  </>
)

/** a paper file with a folded corner */
const FileBase = ({ children, dashed }: { children?: ReactNode; dashed?: boolean }) => (
  <>
    <path
      d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
      fill={dashed ? 'none' : '#f6f1e4'}
      stroke={dashed ? '#a39b86' : O}
      strokeWidth="2"
      strokeLinejoin="round"
      strokeDasharray={dashed ? '3.5 3' : undefined}
    />
    {!dashed && <path d="M25 3v8h8" fill="#d8cfb8" stroke={O} strokeWidth="2" strokeLinejoin="round" />}
    {children}
  </>
)

const GLYPH: Record<IconKind, ReactNode> = {
  // two speech bubbles arguing
  debate: (
    <AppBase>
      <path d="M16 22a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3.5l-4-3.5h-7a2 2 0 0 1-2-2z" fill={BLUE} stroke={O} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7 17a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-8l-4 3v-3H9a2 2 0 0 1-2-2z" fill="#ffb000" stroke={O} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M11 19h8M11 21.6h5" stroke={O} strokeWidth="1.4" strokeLinecap="round" />
    </AppBase>
  ),
  // an eye with a heartbeat in it
  lumina: (
    <AppBase>
      <path d="M5.5 24c4-6.5 8.5-9 14.5-9s10.500 2.500 14.500 9c-4 6.500-8.500 9-14.500 9S9.500 30.500 5.500 24z" fill="#f6f1e4" />
      <circle cx="20" cy="24" r="6" fill={BLUE} />
      <path d="M14.500 24h3l1.500-3.200 2.200 6.200 1.500-3h3" fill="none" stroke="#ffb000" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" />
    </AppBase>
  ),
  // a dossier with a magnifier on top
  dossier: (
    <FileBase>
      <path d="M12 16h11M12 20h7" stroke="#a39b86" strokeWidth="2" strokeLinecap="round" />
      <circle cx="19" cy="27" r="5.200" fill="#ffe066" stroke={O} strokeWidth="2.200" />
      <path d="M23 31l5 5" stroke={O} strokeWidth="3" strokeLinecap="round" />
    </FileBase>
  ),
  // a face inside scanning brackets
  emotion: (
    <AppBase>
      <circle cx="20" cy="24" r="7" fill="#ffb000" />
      <circle cx="17.300" cy="22.200" r="1.200" fill={O} />
      <circle cx="22.700" cy="22.200" r="1.200" fill={O} />
      <path d="M16.500 26.500q3.500 3.500 7 0" fill="none" stroke={O} strokeWidth="1.600" strokeLinecap="round" />
      <path d="M8.500 19v-3.500H12M31.500 19v-3.500H28M8.500 29v3.500H12M31.500 29v3.500H28" fill="none" stroke="#39d353" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
    </AppBase>
  ),
  // a receipt with a PAID stamp
  invoice: (
    <FileBase>
      <path d="M12 15h10M12 19h7M12 23h6" stroke="#a39b86" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 31h16" stroke={O} strokeWidth="2.600" strokeLinecap="round" />
      <circle cx="26" cy="23.500" r="5.500" fill="none" stroke="#1f8a35" strokeWidth="2" />
      <path d="M23.500 23.500l2 2 3.500-4" fill="none" stroke="#1f8a35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </FileBase>
  ),
  // candlesticks, mostly going up
  finley: (
    <AppBase>
      <path d="M12 21v10M20 16v11M28 14v9" stroke="#a39b86" strokeWidth="1.400" />
      <rect x="10" y="24" width="4" height="5" fill="#39d353" />
      <rect x="18" y="18.500" width="4" height="6.500" fill="#d1301f" />
      <rect x="26" y="16" width="4" height="6" fill="#39d353" />
    </AppBase>
  ),
  // a shopping bag with a smile
  shop: (
    <AppBase>
      <path d="M16 21v-2.500a4 4 0 0 1 8 0V21" fill="none" stroke="#f2ecdf" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 21h18l-1.600 11H12.600z" fill="#ffb000" stroke={O} strokeWidth="1.400" strokeLinejoin="round" />
      <path d="M17 26.500q3 3 6 0" fill="none" stroke={O} strokeWidth="1.600" strokeLinecap="round" />
    </AppBase>
  ),
  // a photo with crop marks
  image: (
    <AppBase>
      <rect x="9" y="16" width="22" height="16" rx="1.500" fill={BLUE} />
      <circle cx="15" cy="21" r="2.300" fill="#ffe066" />
      <path d="M9 32l6.500-8 4.500 5.500 4-4 7 6.500z" fill="#39d353" />
      <path d="M6 19v-3.500h3.500M34 29v3.500h-3.500" fill="none" stroke="#f2ecdf" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
    </AppBase>
  ),
  // a kanban board
  projex: (
    <AppBase>
      <rect x="8" y="16" width="7" height="16" rx="1" fill="#3a352b" />
      <rect x="16.500" y="16" width="7" height="16" rx="1" fill="#3a352b" />
      <rect x="25" y="16" width="7" height="16" rx="1" fill="#3a352b" />
      <rect x="9.200" y="18" width="4.600" height="3.200" fill="#ffb000" />
      <rect x="9.200" y="22.500" width="4.600" height="3.200" fill="#ffb000" />
      <rect x="17.700" y="18" width="4.600" height="3.200" fill="#39d353" />
      <rect x="26.200" y="18" width="4.600" height="3.200" fill={BLUE} />
      <rect x="26.200" y="22.500" width="4.600" height="3.200" fill={BLUE} />
      <rect x="26.200" y="27" width="4.600" height="3.200" fill={BLUE} />
    </AppBase>
  ),
  // a chequered flag on a pole
  f1: (
    <AppBase>
      <path d="M11 15v18" stroke="#f2ecdf" strokeWidth="2" strokeLinecap="round" />
      <rect x="13" y="15" width="18" height="11" fill="#f6f1e4" />
      {[0, 1, 2, 3].flatMap((c) => [0, 1, 2].map((r) => ((c + r) % 2 === 0 ? <rect key={`${c}${r}`} x={13 + c * 4.5} y={15 + r * 3.667} width="4.500" height="3.667" fill={O} /> : null)))}
      <rect x="13" y="15" width="18" height="11" fill="none" stroke={O} strokeWidth="1" />
    </AppBase>
  ),
  // fallback if a project has no meta yet
  generic: (
    <AppBase>
      <path d="M16 19l-5 5.500 5 5.500M24 19l5 5.500-5 5.500" fill="none" stroke="#ffb000" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
    </AppBase>
  ),
  // the empty slot: a dashed file with a question mark
  ghost: (
    <FileBase dashed>
      <path d="M15.500 18a4.600 4.600 0 1 1 6.500 4.200c-1.300.8-2 1.500-2 3.100" fill="none" stroke="#ffb000" strokeWidth="2.500" strokeLinecap="round" />
      <circle cx="20" cy="30" r="1.600" fill="#ffb000" />
    </FileBase>
  ),
}

export default function ProjectIcon({ kind, size = 44 }: { kind: IconKind; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false" style={{ display: 'block' }}>
      {GLYPH[kind]}
    </svg>
  )
}
