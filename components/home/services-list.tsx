import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { programmes } from '@/lib/data'

const shortLines: Record<string, string> = {
  '90-day-glow-up':
    'Flagship 13-week track combining strength training, fortnightly body scans, coach check-ins and realistic Indian meal habits for steady results.',
  'strength-foundations':
    'Eight-week beginner onboarding teaching squat, hinge, push, pull and core bracing safely on machines, dumbbells and barbells with coaches.',
  'lean-reset':
    'Steady fat-loss programming pairing resistance circuits, turf sled intervals and daily step targets with practical calorie-aware Indian home meals.',
  'build-phase':
    'Progressive barbell and dumbbell hypertrophy blocks for lifters ready to add lean muscle and push squat, bench and deadlift numbers.',
  'womens-batch':
    'Dedicated Monday to Saturday 9:00 to 11:00 am floor window reserved exclusively for women, coached by Nisha Verma.',
  'personal-training':
    'Dedicated 1-on-1 floor coaching tailored to your schedule, injury history and 90-day goals with every rep watched and logged.',
}

export function ServicesList() {
  return (
    <Section theme="light" aria-labelledby="services-heading">
      <Container className="flex flex-col gap-12 md:gap-16">
        <h2 id="services-heading" className="type-h2 text-balance">
          Programmes
        </h2>

        <ul className="border-t border-line-light">
          {programmes.map((programme) => (
            <li key={programme.slug} className="border-b border-line-light">
              <Link
                href={`/programmes#${programme.slug}`}
                className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-4 rounded-sm py-8 md:grid-cols-12 md:items-center md:py-10"
              >
                <h3 className="col-span-1 font-body text-[22px] font-bold leading-tight tracking-tight text-balance md:col-span-4 md:text-[26px]">
                  {programme.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="col-start-2 row-start-1 flex size-12 items-center justify-center rounded-full border border-line-light text-ink transition-colors duration-200 group-hover:border-ink md:col-span-1 md:col-start-12 md:justify-self-end"
                >
                  <ArrowRight className="size-5 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                </span>
                <div className="col-span-2 flex flex-col gap-2 md:col-span-6 md:col-start-6 md:row-start-1">
                  <p className="type-body text-pretty">{shortLines[programme.slug] ?? programme.description}</p>
                  <p className="font-body text-[15px] text-muted-ink">
                    {programme.sessionsPerWeek} · {programme.duration}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="font-body text-sm text-muted-ink">Check with your doctor before you start.</p>
      </Container>
    </Section>
  )
}
