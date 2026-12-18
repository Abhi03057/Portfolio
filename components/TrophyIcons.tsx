import type { TrophyKind } from '@/lib/certMeta'

/* small flat inline-SVG trophies (own drawings, no icon library). all decorative: aria-hidden. */

const INK = '#1b1810'

type Props = { kind: TrophyKind | 'locked'; size?: number }

export default function Trophy({ kind, size = 64 }: Props) {
  const common = { width: size, height: size, viewBox: '0 0 64 64', 'aria-hidden': true, focusable: false } as const
  switch (kind) {
    case 'hex': // hexagon badge
      return (
        <svg {...common}>
          <path d="M32 4l24 14v28L32 60 8 46V18z" fill="#1d3f9c" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 11l18 10.500v21L32 53 14 42.500v-21z" fill="#2a58d6" stroke="#f2ecdf" strokeWidth="1.600" strokeLinejoin="round" />
          <path d="M22 33l7 7 14-15" fill="none" stroke="#f6f1e4" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'rosette': // ribbon rosette
      return (
        <svg {...common}>
          <path d="M20 36l-8 24 11-5 6 7 6-26z" fill="#a82617" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />
          <path d="M44 36l8 24-11-5-6 7-6-26z" fill="#d1301f" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />
          <g fill="#d1301f" stroke={INK} strokeWidth="2.500">
            {Array.from({ length: 10 }).map((_, i) => {
              const a = (i / 10) * Math.PI * 2
              return <circle key={i} cx={(32 + Math.cos(a) * 17).toFixed(2)} cy={(26 + Math.sin(a) * 17).toFixed(2)} r="6" />
            })}
          </g>
          <circle cx="32" cy="26" r="15" fill="#d1301f" />
          <circle cx="32" cy="26" r="10" fill="#ffb000" stroke={INK} strokeWidth="2.500" />
          <path d="M32 19.500l2.200 4.600 5 .7-3.600 3.500.9 5L32 30.900l-4.500 2.400.9-5-3.600-3.500 5-.7z" fill={INK} />
        </svg>
      )
    case 'cup': // trophy cup
      return (
        <svg {...common}>
          <path d="M18 10h28v14a14 14 0 0 1-28 0z" fill="#ffb000" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 14H9v4a9 9 0 0 0 9 9M46 14h9v4a9 9 0 0 1-9 9" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M18 14H9v4a9 9 0 0 0 9 9M46 14h9v4a9 9 0 0 1-9 9" fill="none" stroke="#ffb000" strokeWidth="1.200" strokeLinecap="round" />
          <path d="M28 38h8v8h-8z" fill="#d89700" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />
          <path d="M20 46h24l3 10H17z" fill="#ffb000" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 13v12" stroke="#fff0b8" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 17l2 4.200 4.600.6-3.300 3.200.8 4.500-4.100-2.200-4.100 2.200.8-4.500-3.300-3.200 4.600-.6z" fill={INK} />
        </svg>
      )
    case 'shield': // shield crest
      return (
        <svg {...common}>
          <path d="M32 4l22 7v18c0 14-9 24-22 31C19 53 10 43 10 29V11z" fill="#f6f1e4" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 10l16 5v14c0 10.500-6.500 18-16 23.500C22.500 47 16 39.500 16 29V15z" fill="#1d3f9c" />
          <path d="M32 10l16 5v14c0 10.500-6.500 18-16 23.500z" fill="#2a58d6" />
          <path d="M32 20l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300-6.500-3.500-6.500 3.500 1.300-7.300-5.300-5.100 7.300-1z" fill="#ffb000" stroke={INK} strokeWidth="1.800" strokeLinejoin="round" />
        </svg>
      )
    case 'locked': // dim silhouette + lock
      return (
        <svg {...common}>
          <path d="M18 10h28v14a14 14 0 0 1-28 0z" fill="none" stroke="#a39b86" strokeWidth="2.500" strokeDasharray="4 4" strokeLinejoin="round" />
          <path d="M28 38h8v8h-8zM20 46h24l3 10H17z" fill="none" stroke="#a39b86" strokeWidth="2.500" strokeDasharray="4 4" strokeLinejoin="round" />
          <rect x="24" y="22" width="16" height="13" fill="#0b0b0c" stroke="#a39b86" strokeWidth="2.500" />
          <path d="M27 22v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#a39b86" strokeWidth="2.500" />
          <circle cx="32" cy="28.500" r="2" fill="#a39b86" />
        </svg>
      )
    default: // star medal on a ribbon
      return (
        <svg {...common}>
          <path d="M18 4h12l6 22H26z" fill="#1d3f9c" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />
          <path d="M46 4H34l-6 22h10z" fill="#d1301f" stroke={INK} strokeWidth="2.500" strokeLinejoin="round" />
          <circle cx="32" cy="40" r="19" fill="#c9c3b2" stroke={INK} strokeWidth="3" />
          <circle cx="32" cy="40" r="13.500" fill="#e6e0cf" stroke={INK} strokeWidth="2" />
          <path d="M32 29.500l3.500 7.200 7.900 1.100-5.700 5.600 1.400 7.900L32 47.600l-7.100 3.700 1.400-7.900-5.700-5.600 7.900-1.100z" fill="#ffb000" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )
  }
}
