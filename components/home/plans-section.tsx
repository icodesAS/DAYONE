import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { plans, trialHref } from '@/lib/data'
import { cn } from '@/lib/utils'

export function PlansSection() {
  return (
    <Section theme="light" aria-labelledby="plans-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-4">
          <h2 id="plans-heading" className="type-h2 text-balance">
            Membership plans
          </h2>
          <p className="type-body text-pretty text-muted-ink">
            {plans.registrationNote}. {plans.freeTrial}.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line-light font-body text-sm text-muted-ink">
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
                      'border-b border-line-light align-middle',
                      isAnnual && 'border-l-4 border-l-signal bg-paper',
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
                    <td className="px-6 py-5 font-body text-lg font-bold whitespace-nowrap">{tier.price}</td>
                    <td className="px-6 py-5 font-body text-base whitespace-nowrap text-muted-ink">{tier.billing}</td>
                    <td className="py-5 pl-6 font-body text-base text-muted-ink">{tier.registrationNote}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="type-h3">Optional add-ons</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-light font-body text-sm text-muted-ink">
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
                  <tr key={addOn.name} className="border-b border-line-light align-top">
                    <th scope="row" className="py-4 pr-6 font-body text-base font-bold">
                      {addOn.name}
                    </th>
                    <td className="px-6 py-4 font-body text-base font-bold whitespace-nowrap">{addOn.price}</td>
                    <td className="py-4 pl-6 font-body text-base text-muted-ink">{addOn.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <Button href={trialHref}>Get a free trial pass</Button>
          <p className="font-body text-sm text-muted-ink">Prices in this demo are examples.</p>
        </div>
      </Container>
    </Section>
  )
}
