import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { trainers } from '@/lib/data'

export function TrainersSection() {
  return (
    <Section theme="dark" aria-labelledby="trainers-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="trainers-heading" className="type-h2 text-balance">
            The coaches
          </h2>
          <Button href="/trainers" variant="secondary" className="self-start text-signal md:self-auto">
            Meet the coaches
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {trainers.map((trainer) => (
            <li key={trainer.name} className="flex flex-col gap-4">
              <Photo image={trainer.photo} ratio="3 / 4" sizes="(min-width: 768px) 25vw, 50vw" zoomOnHover />
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-lg font-bold leading-snug text-text-on-floor">{trainer.name}</h3>
                <p className="font-body text-sm text-muted-on-floor">{trainer.role}</p>
                <p className="font-body text-xs text-signal">{trainer.certification}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
