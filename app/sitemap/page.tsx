import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { glowUpCategories, glowUps, legalLinks, mainNav, programmes, sitemapPage } from '@/lib/data'

export const metadata: Metadata = {
  title: { absolute: 'Sitemap | DAY ONE Fitness' },
  description: sitemapPage.intro,
}

const linkClass =
  'inline-flex min-h-12 items-center rounded-sm font-body text-base font-medium text-accent-on-light underline-offset-[6px] hover:underline'

export default function SitemapPage() {
  return (
    <Section theme="light" aria-labelledby="sitemap-title" className="pt-16 md:pt-24">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-6">
          <h1 id="sitemap-title" className="type-h1 text-balance">
            {sitemapPage.title}
          </h1>
          <p className="type-body text-pretty text-muted-on-light">{sitemapPage.intro}</p>
        </div>

        <div className="grid grid-cols-1 gap-12 border-t border-line-light pt-10 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <h2 className="type-h3">Main pages</h2>
            <ul className="flex flex-col">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/trainers#team" className={linkClass}>
                  Coaching team
                </Link>
              </li>
              <li>
                <Link href="/#process" className={linkClass}>
                  Day 1 to Day 90 process
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  Get a free trial pass
                </Link>
              </li>
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="type-h3">Programmes</h2>
            <ul className="flex flex-col">
              {programmes.map((service) => (
                <li key={service.slug}>
                  <Link href={`/programmes#${service.slug}`} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-4 font-body text-base font-bold">Glow-up categories</h3>
            <ul className="flex flex-col">
              {glowUpCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/glow-ups?category=${cat.slug}`} className={linkClass}>
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="type-h3">Demo glow-ups</h2>
            <ul className="flex flex-col">
              {glowUps.map((project) => (
                <li key={project.slug}>
                  <Link href={`/glow-ups/${project.slug}`} className={linkClass}>
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
