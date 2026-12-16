'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { glowUpCategories, glowUps, trialHref, type GlowUp } from '@/lib/data'
import { cn } from '@/lib/utils'

const ALL = 'all'

const chips = [
  { label: 'All', slug: ALL, count: glowUps.length },
  ...glowUpCategories.map((c) => ({
    label: c.label,
    slug: c.slug,
    count: glowUps.filter((p) => p.category === c.label).length,
  })),
]

function filterProjects(category: string): GlowUp[] {
  const match = glowUpCategories.find((c) => c.slug === category)
  return match ? glowUps.filter((p) => p.category === match.label) : glowUps
}

function normalise(category: string | null) {
  return chips.some((c) => c.slug === category) ? (category as string) : ALL
}

type WorkBrowserViewProps = {
  category: string
  onSelect?: (slug: string) => void
  revealPhotos?: boolean
}

export function WorkBrowserView({ category, onSelect }: WorkBrowserViewProps) {
  const visible = filterProjects(category)

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <div className="flex flex-col gap-5">
        <div role="group" aria-label="Filter glow-ups by category" className="flex flex-wrap gap-2">
          {chips.map((chip) => {
            const active = chip.slug === category
            return (
              <button
                key={chip.slug}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect?.(chip.slug)}
                className={cn(
                  'inline-flex min-h-12 items-center gap-2 rounded-full border px-5 font-body text-base font-bold transition-colors duration-200 ease-soft',
                  active
                    ? 'border-accent bg-accent text-bg-dark'
                    : 'border-line-light text-text-on-light hover:border-muted-on-light',
                )}
              >
                {chip.label}
                <span className={cn('text-sm font-medium', active ? 'text-bg-dark' : 'text-muted-on-light')}>
                  {chip.count}
                </span>
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="font-body text-[15px] text-muted-on-light">
          Showing {visible.length} {visible.length === 1 ? 'glow-up' : 'glow-ups'}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="work-fade flex flex-col items-start gap-6 border-t border-line-light pt-10">
          <p className="type-h3 text-pretty">No glow-ups in this category yet. Start your own Day 1.</p>
          <Button href={trialHref}>Get a free trial pass</Button>
        </div>
      ) : (
        <ul
          key={category}
          className="work-fade grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:items-start md:gap-y-20"
        >
          {visible.map((project) => {
            const firstName = project.name.split(' ')[0]
            return (
              <li key={project.slug}>
                <Link href={`/glow-ups/${project.slug}`} className="group flex flex-col gap-4 rounded-photo">
                  <div className="relative grid aspect-[4/3] grid-cols-2 overflow-hidden rounded-photo bg-floor-2">
                    <div className="relative overflow-hidden border-r border-floor">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img
                        src={project.images.before.src}
                        alt={project.images.before.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-[600ms] ease-soft group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-tag bg-floor/85 px-2 py-0.5 font-body text-xs font-semibold text-text-on-floor">
                        Day 1
                      </span>
                    </div>
                    <div className="relative overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img
                        src={project.images.after.src}
                        alt={project.images.after.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-[600ms] ease-soft group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-tag bg-floor/85 px-2 py-0.5 font-body text-xs font-semibold text-text-on-floor">
                        Day 90 · Demo
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="type-h3 text-pretty">
                      {firstName}, {project.age} · {project.category}
                    </h2>
                    <p className="font-body text-[15px] text-muted-on-light">
                      {project.days} days · {project.sessionsPerWeek} sessions a week
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function WorkBrowser() {
  const searchParams = useSearchParams()
  const category = normalise(searchParams.get('category'))
  const [initialCategory] = useState(category)
  const [hasFiltered, setHasFiltered] = useState(false)
  const revealPhotos = !hasFiltered && category === initialCategory

  const select = (slug: string) => {
    if (slug === category) return
    setHasFiltered(true)
    const url = slug === ALL ? '/glow-ups' : `/glow-ups?category=${slug}`
    window.history.replaceState(null, '', url)
  }

  return <WorkBrowserView category={category} onSelect={select} revealPhotos={revealPhotos} />
}
