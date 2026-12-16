import { BeforeAfter } from '@/components/ui/before-after'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { glowUps } from '@/lib/data'

export function BeforeAfterSection() {
  const project = glowUps[0]
  const { before, after } = project.images
  if (!before || !after) return null

  return (
    <Section theme="light" aria-labelledby="difference-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="difference-heading" className="type-h2 text-balance">
          Day 1 to Day 90
        </h2>
        <figure className="flex flex-col gap-6">
          <BeforeAfter before={before} after={after} label={`Day 1 and Day 90 comparison: ${project.title}`} />
          <figcaption className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-col gap-1">
              <span className="type-h3">{project.title}</span>
              <span className="font-body text-[15px] text-muted-on-light">
                {project.days} days · {project.sessionsPerWeek} sessions/week · {project.liftChange} · Results vary.
                Every body is different.
              </span>
            </div>
            <Button
              href={`/glow-ups/${project.slug}`}
              variant="secondary"
              className="self-start text-accent-on-light md:self-auto"
            >
              See the glow-up
            </Button>
          </figcaption>
        </figure>
      </Container>
    </Section>
  )
}
