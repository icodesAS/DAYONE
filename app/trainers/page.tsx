import type { Metadata } from 'next'
import { CtaBand } from '@/components/home/cta-band'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, trainers, trainersPage } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Trainers | DAY ONE Fitness' },
  description: `Meet the DAY ONE Fitness coaching team at ${company.address}. Coaches helping ${company.membersLabel} members from Day 1 to Day 90.`,
}

export default function TrainersPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="trainers-page-title" className="pt-16 md:pt-24">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          <h1 id="trainers-page-title" className="type-h1 max-w-[14ch] text-balance lg:col-span-5">
            {trainersPage.title}
          </h1>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            {trainersPage.introParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="type-body text-pretty text-muted-on-light">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <Section theme="dark" id="team" aria-labelledby="team-heading" className="scroll-mt-[72px]">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="team-heading" className="type-h2 text-balance">
            {trainersPage.teamHeading}
          </h2>

          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((member) => (
              <li key={member.name} className="flex flex-col gap-4">
                <Photo image={member.photo} ratio="3 / 4" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-body text-lg font-bold leading-snug text-text-on-floor">{member.name}</h3>
                    <p className="font-body text-sm font-semibold text-text-on-floor">
                      {member.role} · {member.speciality}
                    </p>
                    <p className="font-body text-xs text-signal">{member.certification}</p>
                  </div>
                  <p className="font-body text-base leading-relaxed text-pretty text-muted-on-floor">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="principles-heading">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="principles-heading" className="type-h2 text-balance">
            {trainersPage.principlesHeading}
          </h2>

          <ul className="border-t border-line-light">
            {trainersPage.principles.map((principle) => (
              <li
                key={principle.title}
                className="grid grid-cols-1 gap-4 border-b border-line-light py-8 md:grid-cols-12 md:gap-6 md:py-10"
              >
                <h3 className="type-h3 md:col-span-4">{principle.title}</h3>
                <p className="type-body text-pretty text-muted-on-light md:col-span-8">{principle.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
