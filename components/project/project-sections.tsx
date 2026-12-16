import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { BeforeAfter } from '@/components/ui/before-after'
import { Container } from '@/components/ui/container'
import { CountUp } from '@/components/ui/count-up'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import type { GlowUp } from '@/lib/data'
import { cn } from '@/lib/utils'
import { ProjectGallery } from './project-gallery'

function splitRow(entry: string): { label: string; detail: string } {
  const idx = entry.indexOf(':')
  if (idx === -1) return { label: '', detail: entry }
  return { label: entry.slice(0, idx).trim(), detail: entry.slice(idx + 1).trim() }
}

export function ProjectIntro({ project }: { project: GlowUp }) {
  const facts = [
    { label: 'Age', value: String(project.age) },
    { label: 'Goal', value: project.goal },
    { label: 'Programme', value: project.programme },
    { label: 'Time', value: `${project.days} days` },
    { label: 'Sessions a week', value: String(project.sessionsPerWeek) },
    { label: 'Weight', value: `${project.startWeightKg} kg to ${project.nowWeightKg} kg` },
  ]

  return (
    <Section theme="light" aria-labelledby="project-title" className="pt-10 md:pt-16">
      <Container className="flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col items-start gap-8">
          <Link
            href="/glow-ups"
            className="-ml-1 inline-flex min-h-12 items-center gap-1 rounded-full font-body text-base font-bold text-accent-on-light underline-offset-[6px] hover:underline"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            All glow-ups
          </Link>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-tag border border-line-light px-2.5 py-0.5 font-body text-xs font-semibold text-muted-ink">
                Demo
              </span>
              <span className="font-body text-sm font-semibold text-signal-on-light">{project.programme}</span>
            </div>
            <h1 id="project-title" className="type-h1 max-w-[16ch] text-balance">
              {project.name}
            </h1>
            <p className="type-body text-pretty text-muted-on-light">{project.goal}</p>
          </div>
        </div>

        <dl className="grid grid-cols-2 border-y border-line-light md:grid-cols-6">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                'flex flex-col gap-2 border-line-light py-5 pr-4 md:px-5',
                i % 2 === 1 && 'border-l pl-4',
                i >= 2 && 'border-t md:border-t-0',
                i > 0 && 'md:border-l',
                i === 0 && 'md:pl-0',
              )}
            >
              <dt className="font-body text-sm text-muted-on-light">{fact.label}</dt>
              <dd className="font-body text-base font-bold leading-snug text-pretty">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  )
}

export function ProjectBeforeAfter({ project }: { project: GlowUp }) {
  const { before, after } = project.images
  const weightDiff = Number((project.nowWeightKg - project.startWeightKg).toFixed(1))
  const liftMatch = project.liftChange.match(/([+-]?\d+(?:\.\d+)?)\s*kg/i)
  const liftValue = liftMatch ? Number(liftMatch[1]) : 0
  const liftName = project.liftChange.replace(/\s*[+-]?\d+(?:\.\d+)?\s*kg/i, '').trim()

  return (
    <Section theme="dark" aria-labelledby="ba-heading">
      <Container className="flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col gap-4">
          <h2 id="ba-heading" className="type-h2 text-balance">
            Day 1 to Day 90
          </h2>
          <p className="type-body text-pretty text-muted-on-dark">
            Demo image. Results vary. Every body is different. Real member photos are used only with written consent.
          </p>
        </div>

        <BeforeAfter
          before={before}
          after={after}
          ratio="16 / 9"
          label={`${project.name}: Day 1 and Day 90`}
        />

        <dl className="grid grid-cols-1 gap-6 border-y border-floor-line py-6 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <dt className="font-body text-sm text-muted-on-floor">
              Weight change ({project.startWeightKg} to {project.nowWeightKg} kg)
            </dt>
            <dd className="font-body text-3xl font-bold text-signal md:text-4xl">
              <CountUp target={weightDiff} prefix={weightDiff > 0 ? '+' : ''} suffix=" kg" />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-body text-sm text-muted-on-floor">Waist change</dt>
            <dd className="font-body text-3xl font-bold text-signal md:text-4xl">
              <CountUp target={project.waistChangeCm} prefix={project.waistChangeCm > 0 ? '+' : ''} suffix=" cm" />
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-body text-sm text-muted-on-floor">{liftName || 'Key lift'}</dt>
            <dd className="font-body text-3xl font-bold text-signal md:text-4xl">
              <CountUp target={liftValue} prefix={liftValue > 0 ? '+' : ''} suffix=" kg" />
            </dd>
          </div>
        </dl>
      </Container>
    </Section>
  )
}

export function ProjectStory({ project }: { project: GlowUp }) {
  const blocks = [
    { heading: 'Where they started', paragraphs: [project.story.challenge] },
    { heading: 'What they did', paragraphs: project.story.approach },
    { heading: 'What changed', paragraphs: [project.story.result] },
  ]

  return (
    <Section theme="light" surface aria-label="Member 90-day story">
      <Container className="flex flex-col">
        {blocks.map((block, i) => (
          <div
            key={block.heading}
            className={cn(
              'grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-6 md:py-14',
              i > 0 && 'border-t border-line-light',
              i === 0 && 'pt-0 md:pt-0',
              i === blocks.length - 1 && 'pb-0 md:pb-0',
            )}
          >
            <h2 className="type-h3 md:col-span-4">{block.heading}</h2>
            <div className="flex flex-col gap-5 md:col-span-8">
              {block.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="type-body text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </Container>
    </Section>
  )
}

export function ProjectCheckIns({ project }: { project: GlowUp }) {
  const rows = project.weeklyNotes.map(splitRow)

  return (
    <Section theme="light" aria-labelledby="checkins-heading">
      <Container className="flex flex-col gap-10 md:gap-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="checkins-heading" className="type-h2 text-balance">
            Weekly check-ins
          </h2>
          <span className="-rotate-2 rounded-tag bg-signal px-3.5 py-1 font-note text-2xl leading-none text-ink">
            Logged every week
          </span>
        </div>

        <ul className="border-t border-line-light">
          {rows.map((row) => (
            <li
              key={row.label + row.detail}
              className="grid grid-cols-1 gap-2 border-b border-line-light py-5 md:grid-cols-12 md:gap-6"
            >
              <span className="font-body text-base font-bold text-ink md:col-span-3">{row.label}</span>
              <span className="type-body text-pretty text-muted-ink md:col-span-9">{row.detail}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function ProjectMeals({ project }: { project: GlowUp }) {
  const meals = project.sampleDay.map(splitRow)

  return (
    <Section theme="light" surface aria-labelledby="meals-heading">
      <Container className="flex flex-col gap-10 md:gap-12">
        <h2 id="meals-heading" className="type-h2 text-balance">
          A sample day of eating
        </h2>

        <ul className="border-t border-line-light">
          {meals.map((meal) => (
            <li
              key={meal.label + meal.detail}
              className="grid grid-cols-1 gap-2 border-b border-line-light py-5 md:grid-cols-12 md:gap-6"
            >
              <span className="font-body text-base font-bold text-ink md:col-span-3">{meal.label}</span>
              <span className="type-body text-pretty text-muted-ink md:col-span-9">{meal.detail}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}

export function ProjectPhotos({ project }: { project: GlowUp }) {
  return (
    <Section theme="light" aria-labelledby="gallery-heading">
      <Container className="flex flex-col gap-10 md:gap-14">
        <h2 id="gallery-heading" className="type-h2 text-balance">
          Progress gallery
        </h2>
        <ProjectGallery photos={project.images.gallery} title={project.name} />
      </Container>
    </Section>
  )
}

export function ProjectQuote({ project }: { project: GlowUp }) {
  return (
    <Section theme="dark" aria-label="Member quote">
      <Container>
        <figure className="flex max-w-4xl flex-col gap-8">
          <blockquote>
            <p className="font-body text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.2] tracking-[-0.015em] text-pretty">
              {`“${project.quote}”`}
            </p>
          </blockquote>
          <figcaption className="font-body text-base">
            <span className="font-bold">{project.name} (Demo)</span>
            <span className="text-muted-on-dark">, {project.suburb}</span>
          </figcaption>
        </figure>
      </Container>
    </Section>
  )
}

export function NextProject({ project }: { project: GlowUp }) {
  const firstName = project.name.split(' ')[0]

  return (
    <Section theme="light" aria-labelledby="next-heading">
      <Container>
        <Link href={`/glow-ups/${project.slug}`} className="group flex flex-col gap-6 rounded-photo">
          <Photo
            image={project.images.cover}
            zoomOnHover
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[4/3] md:aspect-[21/9]"
          />
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="flex flex-col gap-2">
              <p className="font-body text-base text-muted-on-light">Next glow-up</p>
              <h2 id="next-heading" className="type-h2 max-w-[20ch] text-balance">
                {firstName}, {project.age} · {project.category}
              </h2>
              <p className="font-body text-sm text-muted-on-light">
                {project.days} days · {project.sessionsPerWeek} sessions a week
              </p>
            </div>
            <span className="shrink-0 font-body text-lg font-bold text-accent-on-light underline-offset-[6px] group-hover:underline">
              See the glow-up
            </span>
          </div>
        </Link>
      </Container>
    </Section>
  )
}
