import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Timeline } from '@/components/ui/timeline'
import { roadmap } from '@/lib/data'
import { cn } from '@/lib/utils'

type ProcessSectionProps = {
  theme?: 'dark' | 'light'
  surface?: boolean
}

export function ProcessSection({ theme = 'dark', surface = false }: ProcessSectionProps) {
  const isLight = theme === 'light'

  return (
    <Section theme={theme} surface={surface} id="process" aria-labelledby="process-heading" className="scroll-mt-[72px]">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[136px] lg:col-span-5 lg:self-start">
            <h2 id="process-heading" className="type-h2 text-balance">
              What 90 days looks like
            </h2>
            <p className={cn('type-body text-pretty', isLight ? 'text-muted-ink' : 'text-muted-on-floor')}>
              Every member follows a clear six-stage block—from your Day 1 body scan and foundations through a Week 7
              deload to your Day 90 test.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Timeline steps={roadmap} theme={theme} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
