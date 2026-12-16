import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CtaBand } from '@/components/home/cta-band'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { WorkBrowser, WorkBrowserView } from '@/components/work/work-browser'

export const metadata: Metadata = {
  title: { absolute: 'Glow-ups | DAY ONE Fitness' },
  description:
    'Eight demo 90-day member glow-ups from DAY ONE Fitness in Panchkula, with weekly session counts and plans. Results vary. Every body is different.',
}

export default function GlowUpsPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="glowups-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-12 md:gap-16">
          <div className="flex flex-col gap-6">
            <h1 id="glowups-title" className="type-h1 text-balance">
              Glow-ups
            </h1>
            <p className="type-body text-pretty text-muted-ink">
              Real coaching, real timelines. Every result shows the 90 days behind it.
            </p>
          </div>
          <Suspense fallback={<WorkBrowserView category="all" />}>
            <WorkBrowser />
          </Suspense>
        </Container>
      </Section>
      <CtaBand />
    </>
  )
}
