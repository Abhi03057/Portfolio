import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FilePage from '@/components/FilePage'
import CertDetail from '@/components/CertDetail'
import { certs, profile } from '@/lib/data'
import { certBySlug, certHref, neighbours, toSlug } from '@/lib/routes'

type Params = { params: { slug: string } }

export const dynamicParams = false // only the certificates in lib/data.ts exist; anything else is a 404

export function generateStaticParams() {
  return certs.map((c) => ({ slug: toSlug(c.title) }))
}

export function generateMetadata({ params }: Params): Metadata {
  const c = certBySlug(params.slug)
  if (!c) return {}
  const title = `${c.title} — ${profile.name}`
  const description = `${c.title} · ${c.issuer} (${c.sub}). A certificate earned by ${profile.name}.`
  return {
    title,
    description,
    openGraph: { title, description, type: 'article', url: certHref(c) },
    twitter: { card: 'summary', title, description },
  }
}

export default function CertPage({ params }: Params) {
  const c = certBySlug(params.slug)
  if (!c) notFound()
  const { prev, next } = neighbours(certs, c)
  return (
    <FilePage
      app="trophies"
      title={`trophies/${toSlug(c.title)}`}
      backHref="/#certs"
      backLabel="trophies/"
      prev={{ href: certHref(prev), label: prev.title }}
      next={{ href: certHref(next), label: next.title }}
    >
      <CertDetail c={c} />
    </FilePage>
  )
}
