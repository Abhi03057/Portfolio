import type { Metadata } from 'next'
import { JetBrains_Mono, Caveat, Permanent_Marker } from 'next/font/google'
import './globals.css'
import { profile } from '@/lib/data'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

const permanentMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-permanent-marker',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abhyuday Singh Panwar — Full-Stack Developer',
  description: `CSE (AI & ML) student at SRMIST. ${profile.tagline}`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${caveat.variable} ${permanentMarker.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
