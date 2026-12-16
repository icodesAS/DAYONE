import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company, trialHref } from '@/lib/data'

export function CtaBand() {
  return (
    <Section theme="dark" aria-labelledby="cta-heading">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-6">
          <h2 id="cta-heading" className="type-h2 text-balance">
            Your first day is on us.
          </h2>
          <p className="type-body text-pretty text-muted-on-dark">
            Visit SCO 118, Sector 20, Panchkula or message us to book your free one-day trial pass.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button href={trialHref}>Get a free trial pass</Button>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-floor-line px-6 font-body text-base font-bold text-text-on-floor transition-colors duration-200 hover:border-text-on-floor"
          >
            Message us on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </Container>
    </Section>
  )
}
