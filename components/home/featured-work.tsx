import Link from 'next/link'
import { BeforeAfter } from '@/components/ui/before-after'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { CountUp } from '@/components/ui/count-up'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { featuredGlowUps, glowUps } from '@/lib/data'
import { cn } from '@/lib/utils'

const secondarySlots = [
  { span: 'md:col-span-5', ratio: '4 / 3', sizes: '(min-width: 768px) 42vw, 100vw' },
  { span: 'md:col-span-4 md:mt-12', ratio: '4 / 5', sizes: '(min-width: 768px) 33vw, 100vw' },
  { span: 'md:col-span-3', ratio: '4 / 5', sizes: '(min-width: 768px) 25vw, 100vw' },
]

export function FeaturedWork() {
  const lead = glowUps[0]
  const rest = featuredGlowUps.slice(1, 4)
  const weightDiff = lead.nowWeightKg - lead.startWeightKg
  const liftMatch = lead.liftChange.match(/\+(\d+)/)
  const liftDelta = liftMatch ? Number(liftMatch[1]) : 14
  const liftLabel = lead.liftChange.replace(/\s*\+\d+\s*kg/i, '').trim()

  return (
    <Section theme="dark" aria-labelledby="work-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="work-heading" className="type-h2 text-balance">
          Receipts
        </h2>

        <div className="flex flex-col gap-8">
          <BeforeAfter
            before={lead.images.before}
            after={lead.images.after}
            ratio="16 / 9"
            label={`${lead.name}: Day 1 and Day 90 comparison`}
          />

          <div className="grid grid-cols-1 gap-6 border-y border-floor-line py-6 md:grid-cols-12 md:items-center">
            <div className="flex flex-col gap-1 md:col-span-5">
              <Link href={`/glow-ups/${lead.slug}`} className="type-h3 text-text-on-floor hover:underline">
                {lead.title}
              </Link>
              <p className="font-body text-sm text-muted-on-floor">
                {lead.days} days · {lead.sessionsPerWeek} sessions a week · {lead.programme}
              </p>
              <p className="font-body text-sm text-muted-on-floor">
                Demo image. Results vary. Every body is different.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 md:col-span-7">
              <div className="flex flex-col gap-1">
                <dt className="font-body text-xs text-muted-on-floor">Weight</dt>
                <dd className="font-body text-2xl font-bold text-signal md:text-3xl">
                  <CountUp target={weightDiff} suffix=" kg" />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-xs text-muted-on-floor">Waist</dt>
                <dd className="font-body text-2xl font-bold text-signal md:text-3xl">
                  <CountUp target={lead.waistChangeCm} suffix=" cm" />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-xs text-muted-on-floor">{liftLabel}</dt>
                <dd className="font-body text-2xl font-bold text-signal md:text-3xl">
                  <CountUp target={liftDelta} prefix="+" suffix=" kg" />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12 md:items-start">
          {rest.map((glowUp, i) => {
            const slot = secondarySlots[i % secondarySlots.length]
            return (
              <li key={glowUp.slug} className={cn(slot.span)}>
                <Link href={`/glow-ups/${glowUp.slug}`} className="group flex flex-col gap-4 rounded-photo">
                  <Photo image={glowUp.images.cover} ratio={slot.ratio} sizes={slot.sizes} zoomOnHover />
                  <div className="flex flex-col gap-1">
                    <h3 className="type-h3 text-pretty text-text-on-floor">{glowUp.title}</h3>
                    <p className="font-body text-[15px] text-muted-on-floor">
                      {glowUp.days} days · {glowUp.sessionsPerWeek} sessions/week · {glowUp.liftChange}
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        <Button href="/glow-ups" className="self-start">
          See the glow-ups
        </Button>
      </Container>
    </Section>
  )
}
