import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BrandMark } from '@/components/site/brand-mark'
import { Container } from '@/components/ui/container'
import { company, footerColumns, legalLinks, timings } from '@/lib/data'

const headingClass = 'font-body text-[15px] font-bold text-text-on-floor'
const linkClass =
  'inline-flex min-h-12 items-center rounded-sm font-body text-[15px] text-muted-on-floor transition-colors duration-200 hover:text-text-on-floor'

export function SiteFooter() {
  return (
    <footer className="border-t border-floor-line bg-floor pb-[calc(112px+env(safe-area-inset-bottom))] pt-20 text-text-on-floor md:pb-12 md:pt-24">
      <Container className="flex flex-col gap-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[62ch] flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 self-start rounded-sm">
              <BrandMark className="size-9" />
              <span className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight">
                {company.shortName}
              </span>
            </Link>
            <p className="font-body text-[17px] leading-relaxed text-muted-on-floor text-pretty">
              A neighbourhood strength and conditioning gym at SCO 118, Sector 20, Panchkula, serving Panchkula,
              Chandigarh, Mohali and Zirakpur. Honest monthly prices in INR, real timings, and coaches on the floor from
              Day 1 to Day 90.
            </p>
          </div>
          <div className="flex flex-col font-body text-lg font-bold md:items-end">
            <a
              href={company.phoneHref}
              className="inline-flex min-h-12 items-center rounded-sm underline-offset-[6px] hover:underline"
            >
              {company.phone}
            </a>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 rounded-sm text-signal underline-offset-[6px] hover:underline"
            >
              Message us on WhatsApp
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 border-t border-floor-line pt-12 sm:grid-cols-2 lg:grid-cols-12">
          {footerColumns.map((col) => (
            <nav
              key={col.heading}
              aria-label={`Footer ${col.heading.toLowerCase()}`}
              className="flex flex-col gap-3 lg:col-span-2"
            >
              <h2 className={headingClass}>{col.heading}</h2>
              <ul className="flex flex-col">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className={headingClass}>Timings</h2>
            <table className="w-full border-collapse text-left font-body text-[14px]">
              <tbody className="divide-y divide-floor-line">
                {timings.map((row) => (
                  <tr key={row.day}>
                    <th scope="row" className="py-2.5 pr-3 font-medium text-text-on-floor">
                      {row.day}
                    </th>
                    <td className="py-2.5 text-muted-on-floor tabular-nums">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className={headingClass}>Find us</h2>
            <address className="flex flex-col gap-1 not-italic">
              <span className="font-body text-[15px] leading-relaxed text-muted-on-floor">{company.address}</span>
              <a
                href={company.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} gap-1.5 font-semibold text-signal hover:text-signal-hover`}
              >
                Get directions
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-floor-line pt-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="font-body text-sm text-muted-on-floor">
              © {company.currentYear} {company.name}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${linkClass} text-sm`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-1 font-body text-sm leading-relaxed text-muted-on-floor">
            <p>GSTIN {company.gstin}</p>
            <p>Concept design for demonstration. DAY ONE Fitness is not a real business.</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
