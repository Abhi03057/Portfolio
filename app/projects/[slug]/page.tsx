import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FilePage from '@/components/FilePage'
import ProjectDetail from '@/components/ProjectDetail'
import { profile, projects } from '@/lib/data'
import { metaFor, splitDesc } from '@/lib/projectMeta'
import { neighbours, projectBySlug, projectHref, toSlug } from '@/lib/routes'

type Params = { params: { slug: string } }

export const dynamicParams = false // only the projects in lib/data.ts exist; anything else is a 404

export function generateStaticParams() {
  return projects.map((p) => ({ slug: toSlug(p.title) }))
}

export function generateMetadata({ params }: Params): Metadata {
  const p = projectBySlug(params.slug)
  if (!p) return {}
  const title = `${p.title} — ${profile.name}`
  const description = metaFor(p.title).line || splitDesc(p.desc).built
  return {
    title,
    description,
    openGraph: { title, description, type: 'article', url: projectHref(p) },
    twitter: { card: 'summary', title, description },
  }
}

export default function ProjectPage({ params }: Params) {
  const p = projectBySlug(params.slug)
  if (!p) notFound()
  const { prev, next } = neighbours(projects, p)
  return (
    <FilePage
      app="projects"
      title={`projects/${toSlug(p.title)}`}
      backHref="/#projects"
      backLabel="projects/"
      prev={{ href: projectHref(prev), label: prev.title }}
      next={{ href: projectHref(next), label: next.title }}
    >
      <ProjectDetail p={p} />
    </FilePage>
  )
}
