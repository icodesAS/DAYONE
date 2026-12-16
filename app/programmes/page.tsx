import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { CtaBand } from '@/components/home/cta-band'
import { ProcessSection } from '@/components/home/process-section'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, faqs, glowUps, programmes, programmesPage } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: { absolute: 'Programmes | DAY ONE Fitness' },
  description: programmesPage.intro,
}

const sampleGlowUpWeek = [
  { day: 'Monday', session: 'Upper body strength', focus: 'Dumbbell press, rows, core bracing', duration: '50 mins' },
  { day: 'Tuesday', session: 'Lower body strength', focus: 'Goblet or back squat, RDL, calves', duration: '50 mins' },
  { day: 'Wednesday', session: 'Active recovery', focus: '8,000 steps + 15-minute hip mobility', duration: '35 mins' },
  { day: 'Thursday', session: 'Upper push & pull', focus: 'Overhead press, lat pulldown, carries', duration: '50 mins' },
  { day: 'Friday', session: 'Conditioning & turf', focus: 'Sled pushes, rower intervals, core', duration: '45 mins' },
  { day: 'Saturday', session: 'Optional studio batch', focus: 'Mobility or Saturday HIIT class', duration: '45 mins' },
  { day: 'Sunday', session: 'Rest day', focus: 'Sleep, hydration and home meals', duration: 'Off floor' },
]

export default function ProgrammesPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="programmes-page-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-6">
          <h1 id="programmes-page-title" className="type-h1 max-w-[16ch] text-balance">
            {programmesPage.title}
          </h1>
          <p className="type-body text-pretty text-muted-on-light">{programmesPage.intro}</p>
        </Container>
      </Section>

      {programmes.map((service, index) => {
        const isDark = index % 2 === 0
        const photoRight = index % 2 === 0
        const related = service.relatedGlowUpSlugs
          .map((slug) => glowUps.find((p) => p.slug === slug))
          .filter((p): p is (typeof glowUps)[number] => Boolean(p))
        const mutedText = isDark ? 'text-muted-on-dark' : 'text-muted-on-light'
        const lineBorder = isDark ? 'border-line-dark' : 'border-line-light'
        const linkColor = isDark ? 'text-accent' : 'text-accent-on-light'

        return (
          <Section
            key={service.slug}
            id={service.slug}
            theme={isDark ? 'dark' : 'light'}
            aria-labelledby={`${service.slug}-heading`}
            className="scroll-mt-[72px]"
          >
            <Container className="flex flex-col gap-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className={cn('lg:col-span-6', photoRight && 'lg:order-2')}>
                  <Photo
                    image={service.photo}
                    ratio="4 / 3"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>

                <div className={cn('flex flex-col gap-8 lg:col-span-6', photoRight && 'lg:order-1')}>
                  <div className="flex flex-col gap-5">
                    <h2 id={`${service.slug}-heading`} className="type-h2 text-balance">
                      {service.name}
                    </h2>
                    <p className={cn('type-body text-pretty', mutedText)}>{service.longDescription}</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h3 className="font-body text-base font-bold">What’s included</h3>
                    <ul className={cn('grid grid-cols-1 gap-2 border-t pt-4 sm:grid-cols-2', lineBorder)}>
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 font-body text-[15px] leading-snug">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className={cn('grid grid-cols-1 gap-6 border-y py-5 sm:grid-cols-2', lineBorder)}>
                    <div className="flex flex-col gap-1">
                      <dt className={cn('font-body text-sm', mutedText)}>Sessions a week &amp; duration</dt>
                      <dd className="font-body text-lg font-bold leading-snug">
                        {service.sessionsPerWeek} · {service.duration}
                      </dd>
                      <dd className={cn('font-body text-sm', mutedText)}>{service.priceNote}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className={cn('font-body text-sm', mutedText)}>A good fit if…</dt>
                      <dd className="font-body text-base leading-relaxed text-pretty">{service.goodFitIf}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-6">
                    <Button
                      href={company.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Talk to a coach on WhatsApp about ${service.name}`}
                    >
                      Talk to a coach on WhatsApp
                    </Button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <p className={cn('font-body text-sm', mutedText)}>Related demo glow-ups</p>
                    <ul className="flex flex-col gap-1">
                      {related.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={`/glow-ups/${project.slug}`}
                            className={cn(
                              'group inline-flex min-h-12 items-center gap-2 rounded-sm font-body text-base font-bold underline-offset-[6px] hover:underline',
                              linkColor,
                            )}
                          >
                            <span>{project.title}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 shrink-0 transition-transform duration-300 ease-soft group-hover:translate-x-1"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {service.slug === '90-day-glow-up' ? (
                <div className={cn('flex flex-col gap-6 border-t pt-10', lineBorder)}>
                  <div className="flex flex-col gap-2">
                    <h3 className="type-h3">Sample week in the 90-Day Glow Up</h3>
                    <p className={cn('font-body text-sm', mutedText)}>
                      Example 4-session split scheduled around work or college hours. Check with your doctor before you
                      start.
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left">
                      <thead>
                        <tr className={cn('border-b font-body text-sm', lineBorder, mutedText)}>
                          <th scope="col" className="py-3 pr-6 font-semibold">
                            Day
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Session
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Focus
                          </th>
                          <th scope="col" className="py-3 pl-6 font-semibold">
                            Duration
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleGlowUpWeek.map((row) => (
                          <tr key={row.day} className={cn('border-b align-top', lineBorder)}>
                            <th scope="row" className="py-4 pr-6 font-body text-base font-bold whitespace-nowrap">
                              {row.day}
                            </th>
                            <td className="px-6 py-4 font-body text-base font-semibold whitespace-nowrap">
                              {row.session}
                            </td>
                            <td className={cn('px-6 py-4 font-body text-base', mutedText)}>{row.focus}</td>
                            <td className={cn('py-4 pl-6 font-body text-base whitespace-nowrap', mutedText)}>
                              {row.duration}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </Container>
          </Section>
        )
      })}

      <Section theme="light" surface aria-labelledby="every-job-heading">
        <Container className="flex flex-col gap-10 md:gap-14">
          <h2 id="every-job-heading" className="type-h2 text-balance">
            {programmesPage.onEveryJobHeading}
          </h2>

          <ul className="border-t border-line-light">
            {programmesPage.onEveryJob.map((line) => (
              <li
                key={line}
                className="flex items-start gap-4 border-b border-line-light py-5 font-body text-lg leading-relaxed text-pretty"
              >
                <Check aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-accent-on-light" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <p className="font-body text-base font-bold text-text-on-light">
            Check with your doctor before you start.
          </p>
        </Container>
      </Section>

      <ProcessSection theme="dark" />

      <Section theme="light" aria-labelledby="programmes-faq-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="programmes-faq-heading" className="type-h2 text-balance">
            {programmesPage.faqHeading}
          </h2>
          <Accordion items={faqs} />
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
