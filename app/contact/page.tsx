import type { Metadata } from 'next'
import { Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { company, contactPage, timings } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Free Trial Pass | DAY ONE Fitness' },
  description: `Get a free 1-day trial pass at DAY ONE Fitness, ${company.address}, or message us on WhatsApp.`,
}

export default function ContactPage() {
  return (
    <Section theme="light" aria-labelledby="contact-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-6">
          <h1 id="contact-title" className="type-h1 text-balance">
            {contactPage.title}
          </h1>
          <p className="type-body text-pretty text-muted-on-light">{contactPage.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside aria-label="Gym hours, address and WhatsApp" className="flex flex-col gap-10 lg:col-span-5">
            <Button
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-between"
            >
              Message us on WhatsApp
            </Button>

            <div className="flex flex-col gap-4 border-t border-line-light pt-8">
              <h2 className="type-h3">Hours and address</h2>
              <dl className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <dt className="font-body text-sm text-muted-on-light">Address</dt>
                  <dd className="font-body text-base font-medium">{company.address}</dd>
                </div>
                <div className="flex flex-col gap-2">
                  <dt className="font-body text-sm text-muted-on-light">Hours</dt>
                  <dd className="overflow-x-auto">
                    <table className="w-full border-collapse text-left font-body text-sm">
                      <tbody>
                        {timings.map((row) => (
                          <tr key={row.day} className="border-b border-line-light">
                            <th scope="row" className="py-2.5 pr-4 font-bold text-ink">
                              {row.day}
                            </th>
                            <td className="py-2.5 text-muted-ink tabular-nums">{row.hours}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-body text-sm text-muted-on-light">Phone</dt>
                  <dd>
                    <a
                      href={company.phoneHref}
                      className="inline-flex min-h-12 items-center gap-2 rounded-sm font-body text-lg font-bold text-accent-on-light underline-offset-[6px] hover:underline"
                    >
                      <Phone aria-hidden="true" className="size-4 shrink-0" />
                      {company.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-photo border border-line-light bg-bg-dark">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
              <img
                src={contactPage.mapImage.src}
                alt={contactPage.mapImage.alt}
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  )
}
