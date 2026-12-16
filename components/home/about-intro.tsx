import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company } from '@/lib/data'

const aboutFacts = [
  `Opened in ${company.opened} at ${company.address}.`,
  `Dedicated women's batch ${company.womensBatch}.`,
  `${company.membersLabel} members coached across Panchkula, Chandigarh, Mohali and Zirakpur.`,
]

export function AboutIntro() {
  return (
    <Section theme="light" aria-labelledby="about-heading">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 id="about-heading" className="type-h2 text-balance lg:col-span-5">
          A gym that doesn&apos;t make you feel behind.
        </h2>

        <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <div className="flex flex-col gap-5">
            <p className="type-body text-pretty">
              Gurpreet Singh opened DAY ONE Fitness in Sector 20, Panchkula in {company.opened} because too many people
              pay for a membership, get handed a printed sheet on day one, and are left guessing on crowded machines.
            </p>
            <p className="type-body text-pretty text-muted-ink">
              Here, coaches watch your reps on the floor and check in every week—tracking your weights, adjusting loads
              when life gets busy, and keeping nutrition grounded in everyday home food.
            </p>
          </div>

          <ul className="border-t border-line-light">
            {aboutFacts.map((fact) => (
              <li key={fact} className="border-b border-line-light py-4 font-body text-base font-medium text-ink">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
