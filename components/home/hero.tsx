import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { images, trialHref } from '@/lib/data'

const headlineWords = 'Day 1 is the hardest. Day 90 is a different you.'.split(' ')

const heroFacts = [
  '5:30 am to 10:30 pm',
  "Women's batch 9 to 11 am",
  'Certified coaches',
  '1,200 members',
] as const

export function Hero() {
  return (
    <Section theme="dark" flush id="hero" aria-labelledby="hero-heading" className="relative">
      <div className="absolute inset-0 overflow-hidden bg-floor">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export with unoptimised images */}
        <img
          src={images.heroFloor.src}
          alt={images.heroFloor.alt}
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-floor/70" />
      </div>

      <Container className="relative z-10 flex flex-col gap-10 pb-16 pt-[132px] md:pb-24 md:pt-[176px]">
        <div className="flex max-w-4xl flex-col gap-7">
          <h1 id="hero-heading" className="type-h1 text-balance">
            {headlineWords.map((word, i) => (
              <span key={`${word}-${i}`} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                <span className="hero-word" style={{ animationDelay: `${i * 60}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="type-body text-pretty text-text-on-floor">
            A neighbourhood gym in Panchkula with real coaches, real prices and real receipts. Try one day free.
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-1">
            <Button href={trialHref}>Get a free trial pass</Button>
            <Button href="/glow-ups" variant="secondary" className="text-text-on-floor">
              See the glow-ups
            </Button>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 border-t border-floor-line lg:grid-cols-4">
          {heroFacts.map((fact, i) => (
            <li
              key={fact}
              className={`border-floor-line py-5 font-body text-[15px] font-semibold leading-snug text-text-on-floor md:px-6 ${
                i % 2 === 1 ? 'border-l pl-4' : 'pr-4'
              } ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} ${
                i === 0 ? 'md:pl-0' : ''
              }`}
            >
              {fact}
            </li>
          ))}
        </ul>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 right-6 z-20 -rotate-3 rounded-tag bg-signal px-4 py-1.5 font-note text-2xl leading-none text-ink md:right-12 md:text-3xl"
      >
        Day 1 → Day 90
      </div>
    </Section>
  )
}
