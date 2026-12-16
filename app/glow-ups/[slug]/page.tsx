import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBand } from '@/components/home/cta-band'
import {
  NextProject,
  ProjectBeforeAfter,
  ProjectCheckIns,
  ProjectIntro,
  ProjectMeals,
  ProjectPhotos,
  ProjectQuote,
  ProjectStory,
} from '@/components/project/project-sections'
import { glowUps } from '@/lib/data'

export const dynamicParams = false

export function generateStaticParams() {
  return glowUps.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const glowUp = glowUps.find((p) => p.slug === slug)
  if (!glowUp) return {}
  return {
    title: { absolute: `${glowUp.name} — ${glowUp.category} | DAY ONE Fitness` },
    description: glowUp.summary,
    openGraph: { images: [glowUp.images.cover.src] },
  }
}

export default async function GlowUpPage({ params }: Props) {
  const { slug } = await params
  const index = glowUps.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const project = glowUps[index]
  const next = glowUps[(index + 1) % glowUps.length]

  return (
    <>
      <ProjectIntro project={project} />
      <ProjectBeforeAfter project={project} />
      <ProjectStory project={project} />
      <ProjectCheckIns project={project} />
      <ProjectMeals project={project} />
      <ProjectPhotos project={project} />
      <ProjectQuote project={project} />
      <NextProject project={next} />
      <CtaBand />
    </>
  )
}
