import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, facilities, timings } from '@/lib/data'
import { cn } from '@/lib/utils'

const featuredFacilities = [
  { item: facilities[0], span: 'md:col-span-7', ratio: '16 / 10', sizes: '(min-width: 768px) 58vw, 100vw' },
  { item: facilities[3], span: 'md:col-span-5', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { item: facilities[4], span: 'md:col-span-5', ratio: '4 / 3', sizes: '(min-width: 768px) 42vw, 100vw' },
  { item: facilities[6], span: 'md:col-span-7', ratio: '16 / 10', sizes: '(min-width: 768px) 58vw, 100vw' },
]

export function FacilitiesTimings() {
  return (
    <Section theme="light" aria-labelledby="facilities-timings-heading">
      <Container className="flex flex-col gap-14 md:gap-16">
        <h2 id="facilities-timings-heading" className="type-h2 text-balance">
          Facilities and timings
        </h2>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          {featuredFacilities.map(({ item, span, ratio, sizes }) => (
            <li key={item.name} className={cn('group flex flex-col gap-3', span)}>
              <Photo image={item.photo} ratio={ratio} sizes={sizes} zoomOnHover />
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-body text-base font-bold text-ink">{item.name}</span>
                <span className="font-body text-sm text-muted-ink">{item.zone}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-12 border-t border-line-light pt-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <h3 className="type-h3">Floor equipment</h3>
            <ul className="grid grid-cols-1 gap-x-8 border-t border-line-light sm:grid-cols-2">
              {facilities.map((facility) => (
                <li key={facility.name} className="flex flex-col gap-1 border-b border-line-light py-4">
                  <span className="font-body text-base font-bold text-ink">{facility.name}</span>
                  <span className="font-body text-sm text-muted-ink">{facility.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <h3 className="type-h3">Opening timings</h3>
            <table className="w-full border-collapse border-t border-line-light text-left font-body text-base">
              <tbody>
                {timings.map((row) => (
                  <tr key={row.day} className="border-b border-line-light">
                    <th scope="row" className="py-4 pr-4 font-bold text-ink">
                      {row.day}
                    </th>
                    <td className="py-4 text-muted-ink tabular-nums">{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-body text-sm text-muted-ink">{company.address}</p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
