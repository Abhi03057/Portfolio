import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abhyuday Singh Panwar — Full-Stack Developer',
  description: 'CSE (AI & ML) undergrad at SRMIST · Full-Stack & AI-Powered Applications',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
