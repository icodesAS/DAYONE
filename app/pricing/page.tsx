import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { CtaBand } from '@/components/home/cta-band'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { faqs, plans, programmesPage, trialHref } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: { absolute: 'Pricing | DAY ONE Fitness' },
  description:
    'Transparent membership plans in INR at DAY ONE Fitness, Sector 20, Panchkula. Monthly, quarterly, half-yearly and annual options.',
}

const trialSteps = [
  {
    step: '01',
    title: 'Book your one-day pass',
    description:
      'Pick a morning, women-only or evening slot through the contact form or WhatsApp. No card details needed.',
  },
  {
    step: '02',
    title: 'Visit SCO 118, Sector 20',
    description:
      'Bring photo ID and clean indoor training shoes. A coach walks you through the racks, turf and changing rooms.',
  },
  {
    step: '03',
    title: 'Train free, decide later',
    description:
      'Finish a full workout on the floor and chat with a coach if you want a 90-day plan. Zero pushy sales calls.',
  },
]

const pricingFaqs = [faqs[1], faqs[2], faqs[3], faqs[7]]

export default function PricingPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="pricing-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-6">
          <h1 id="pricing-title" className="type-h1 text-balance">
            Pricing, no cap.
          </h1>
          <p className="type-body text-pretty text-muted-ink">
            Every membership price is listed upfront in INR (₹). Registration is ₹1,000 one-time and waived free on the
            Annual plan. Prices in this demo are examples.
          </p>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="plans-table-heading">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-4">
            <h2 id="plans-table-heading" className="type-h2 text-balance">
              Membership plans
            </h2>
            <p className="type-body text-pretty text-muted-on-floor">
              {plans.registrationNote}. {plans.freeTrial}.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-floor-line font-body text-sm text-muted-on-floor">
                  <th scope="col" className="py-4 pr-6 font-semibold">
                    Plan
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Billing
                  </th>
                  <th scope="col" className="py-4 pl-6 font-semibold">
                    Registration
                  </th>
                </tr>
              </thead>
              <tbody>
                {plans.tiers.map((tier) => {
                  const isAnnual = tier.name === 'Annual'
                  return (
                    <tr
                      key={tier.name}
                      className={cn(
                        'border-b border-floor-line align-middle',
                        isAnnual && 'border-l-4 border-l-signal bg-floor-2',
                      )}
                    >
                      <th scope="row" className={cn('py-5 pr-6 font-body text-base font-bold', isAnnual && 'pl-4')}>
                        <span className="inline-flex items-center gap-3">
                          {tier.name}
                          {isAnnual ? (
                            <span className="rounded-tag bg-signal px-2 py-0.5 font-body text-xs font-bold text-ink">
                              Best value
                            </span>
                          ) : null}
                        </span>
                      </th>
                      <td className="px-6 py-5 font-body text-lg font-bold whitespace-nowrap text-text-on-floor">
                        {tier.price}
                      </td>
                      <td className="px-6 py-5 font-body text-base whitespace-nowrap text-muted-on-floor">
                        {tier.billing}
                      </td>
                      <td className="py-5 pl-6 font-body text-base text-muted-on-floor">{tier.registrationNote}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="type-h3 text-text-on-floor">Optional add-ons</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-floor-line font-body text-sm text-muted-on-floor">
                    <th scope="col" className="py-3 pr-6 font-semibold">
                      Add-on
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Price
                    </th>
                    <th scope="col" className="py-3 pl-6 font-semibold">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {plans.addOns.map((addOn) => (
                    <tr key={addOn.name} className="border-b border-floor-line align-top">
                      <th scope="row" className="py-4 pr-6 font-body text-base font-bold text-text-on-floor">
                        {addOn.name}
                      </th>
                      <td className="px-6 py-4 font-body text-base font-bold whitespace-nowrap text-signal">
                        {addOn.price}
                      </td>
                      <td className="py-4 pl-6 font-body text-base text-muted-on-floor">{addOn.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <Button href={trialHref}>Get a free trial pass</Button>
            <p className="font-body text-sm text-muted-on-floor">Prices in this demo are examples.</p>
          </div>
        </Container>
      </Section>

      <Section theme="light" surface aria-labelledby="plan-includes-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="plan-includes-heading" className="type-h2 text-balance">
            What every plan includes
          </h2>
          <ul className="grid grid-cols-1 gap-x-8 border-t border-line-light md:grid-cols-2">
            {programmesPage.onEveryJob.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-line-light py-5 font-body text-base leading-relaxed text-ink"
              >
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-signal-on-light" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="free-trial-heading">
        <Container className="flex flex-col gap-12">
          <h2 id="free-trial-heading" className="type-h2 text-balance">
            How the free trial works
          </h2>
          <ol className="grid grid-cols-1 gap-8 border-t border-line-light pt-8 md:grid-cols-3">
            {trialSteps.map((item) => (
              <li key={item.step} className="flex flex-col gap-3">
                <span className="font-body text-sm font-bold text-signal-on-light">{item.step}</span>
                <h3 className="type-h3">{item.title}</h3>
                <p className="type-body text-pretty text-muted-ink">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="freeze-refund-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="freeze-refund-heading" className="type-h2 text-balance">
            Freeze and refund rules
          </h2>
          <div className="grid grid-cols-1 gap-10 border-t border-floor-line pt-8 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="type-h3 text-text-on-floor">Membership freeze (up to 30 days)</h3>
              <p className="type-body text-pretty text-muted-on-floor">
                Quarterly, half-yearly and annual plans can be frozen for up to 30 days per billing cycle for travel,
                work trips, exams or medical rest. Freeze requests must be for at least 10 days and sent on WhatsApp at
                least 48 hours before your break starts.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="type-h3 text-text-on-floor">Refund policy (demo)</h3>
              <p className="type-body text-pretty text-muted-on-floor">
                Monthly plans stop at the end of the 30-day cycle with no cancellation fee. For demo purposes, multi-month
                plans are refundable within 7 days of activation (excluding the ₹1,000 registration fee). After 7 days,
                remaining months can be frozen or transferred once to a family member.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="pricing-faq-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="pricing-faq-heading" className="type-h2 text-balance">
            Pricing questions
          </h2>
          <Accordion items={pricingFaqs} />
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
