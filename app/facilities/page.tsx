import type { Metadata } from 'next'
import { CtaBand } from '@/components/home/cta-band'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Photo } from '@/components/ui/photo'
import { Section } from '@/components/ui/section'
import { company, facilities, timings, timetable, trialHref } from '@/lib/data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: { absolute: 'Facilities | DAY ONE Fitness' },
  description:
    'Equipment list, weekly class timetable, women-only batch details, gym etiquette and parking at DAY ONE Fitness, Sector 20, Panchkula.',
}

const photoGrid = [
  { item: facilities[0], span: 'md:col-span-7', ratio: '16 / 10', sizes: '(min-width: 768px) 58vw, 100vw' },
  { item: facilities[1], span: 'md:col-span-5', ratio: '4 / 5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { item: facilities[3], span: 'md:col-span-4', ratio: '4 / 5', sizes: '(min-width: 768px) 33vw, 100vw' },
  { item: facilities[4], span: 'md:col-span-8', ratio: '16 / 10', sizes: '(min-width: 768px) 67vw, 100vw' },
  { item: facilities[6], span: 'md:col-span-7', ratio: '16 / 10', sizes: '(min-width: 768px) 58vw, 100vw' },
  { item: facilities[7], span: 'md:col-span-5', ratio: '4 / 3', sizes: '(min-width: 768px) 42vw, 100vw' },
]

const equipmentInventory = [
  { item: 'Olympic power racks with spotter arms', quantity: '6 racks' },
  { item: 'Hardwood & rubber deadlift platforms', quantity: '2 platforms' },
  { item: 'Competition Olympic barbells (20 kg & 15 kg)', quantity: '10 bars' },
  { item: 'Calibrated steel & bumper weight plates', quantity: '1,200 kg total' },
  { item: 'Rubber hex dumbbells (2.5 kg to 50 kg)', quantity: '20 pairs' },
  { item: 'Heavy-duty flat & adjustable benches', quantity: '8 benches' },
  { item: 'Dual cable crossover towers', quantity: '2 stations' },
  { item: 'Plate-loaded strength machines', quantity: '6 machines' },
  { item: '20-metre turf lane & prowler sleds', quantity: '2 sleds' },
  { item: 'Cast-iron kettlebells (8 kg to 32 kg)', quantity: '24 kettlebells' },
  { item: 'Concept2 rowers & ski-ergs', quantity: '4 ergs' },
  { item: 'Commercial treadmills & air bikes', quantity: '8 machines' },
]

const gymEtiquette = [
  'Carry clean indoor training shoes and change into them at the entrance.',
  'Use a small hand towel on benches and wipe down pads after your set.',
  'Re-rack all barbells, dumbbells and plates to their labelled slots when finished.',
  'Share racks and machines between sets during busy morning and evening hours.',
  'Keep gym bags and water bottles inside lockers or along the wall, clear of walkways.',
  'Follow coach instructions around deadlift platforms and the 20-metre sled turf.',
]

export default function FacilitiesPage() {
  return (
    <>
      <Section theme="light" aria-labelledby="facilities-title" className="pt-16 md:pt-24">
        <Container className="flex flex-col gap-6">
          <h1 id="facilities-title" className="type-h1 text-balance">
            The gym
          </h1>
          <p className="type-body text-pretty text-muted-ink">
            Two floors of calibrated racks, free weights, sled turf, cardio ergs and studio space at {company.address}.
            Open {company.hours}.
          </p>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="floor-photos-heading">
        <Container className="flex flex-col gap-12 md:gap-16">
          <h2 id="floor-photos-heading" className="type-h2 text-balance">
            Inside the floor
          </h2>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
            {photoGrid.map(({ item, span, ratio, sizes }) => (
              <li key={item.name} className={cn('group flex flex-col gap-3', span)}>
                <Photo image={item.photo} ratio={ratio} sizes={sizes} zoomOnHover />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-body text-base font-bold text-text-on-floor">{item.name}</span>
                  <span className="font-body text-sm text-muted-on-floor">{item.zone}</span>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section theme="light" surface aria-labelledby="equipment-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="equipment-heading" className="type-h2 text-balance">
            Equipment
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-light font-body text-sm text-muted-ink">
                  <th scope="col" className="py-4 pr-6 font-semibold">
                    Item
                  </th>
                  <th scope="col" className="py-4 pl-6 font-semibold">
                    Quantity
                  </th>
                </tr>
              </thead>
              <tbody>
                {equipmentInventory.map((row) => (
                  <tr key={row.item} className="border-b border-line-light">
                    <th scope="row" className="py-4 pr-6 font-body text-base font-bold text-ink">
                      {row.item}
                    </th>
                    <td className="py-4 pl-6 font-body text-base whitespace-nowrap text-muted-ink tabular-nums">
                      {row.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section theme="light" id="timetable" aria-labelledby="timetable-heading" className="scroll-mt-[72px]">
        <Container className="flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col gap-4">
            <h2 id="timetable-heading" className="type-h2 text-balance">
              Weekly timetable
            </h2>
            <p className="type-body text-pretty text-muted-ink">
              All Strength, HIIT, Yoga, Zumba and Mobility classes are included with every membership. Scroll sideways
              inside the table on mobile.
            </p>
          </div>

          <div className="overflow-x-auto rounded-panel border border-line-light bg-paper">
            <table className="w-full min-w-[780px] border-collapse text-left font-body text-sm">
              <thead>
                <tr className="border-b border-line-light text-muted-ink">
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Time
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Mon
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Tue
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Wed
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Thu
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Fri
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Sat
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Sun
                  </th>
                </tr>
              </thead>
              <tbody>
                {timetable.map((slot) => (
                  <tr key={slot.time} className="border-b border-line-light last:border-b-0">
                    <th scope="row" className="px-4 py-4 font-bold whitespace-nowrap text-ink tabular-nums">
                      {slot.time}
                    </th>
                    <td className="px-4 py-4 text-muted-ink">{slot.mon}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.tue}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.wed}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.thu}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.fri}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.sat}</td>
                    <td className="px-4 py-4 text-muted-ink">{slot.sun}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section theme="dark" aria-labelledby="womens-batch-heading">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <h2 id="womens-batch-heading" className="type-h2 text-balance">
              Women&apos;s batch
            </h2>
            <p className="type-body text-pretty text-muted-on-floor">
              Monday to Saturday from 9:00 am to 11:00 am, the main Sector 20 floor is reserved exclusively for women
              members and coached by Nisha Verma.
            </p>
            <p className="type-body text-pretty text-muted-on-floor">
              Sessions cover barbell and dumbbell strength, mobility, HIIT, yoga and Zumba—with private changing rooms,
              lockers and zero extra membership fee.
            </p>
            <div className="pt-2">
              <Button href={trialHref}>Get a free trial pass</Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Photo
              image={facilities[6].photo}
              ratio="4 / 3"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Container>
      </Section>

      <Section theme="light" surface aria-labelledby="etiquette-heading">
        <Container className="flex flex-col gap-10 md:gap-12">
          <h2 id="etiquette-heading" className="type-h2 text-balance">
            Gym etiquette
          </h2>
          <ol className="border-t border-line-light">
            {gymEtiquette.map((rule, i) => (
              <li
                key={rule}
                className="grid grid-cols-1 gap-2 border-b border-line-light py-5 md:grid-cols-12 md:gap-6"
              >
                <span className="font-body text-sm font-bold text-signal-on-light md:col-span-2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="type-body text-pretty text-ink md:col-span-10">{rule}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section theme="light" aria-labelledby="parking-directions-heading">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <h2 id="parking-directions-heading" className="type-h2 text-balance">
              Parking and directions
            </h2>
            <p className="type-body text-pretty text-muted-ink">
              Free two-wheeler and car parking is available directly outside SCO 118 on the Sector 20 market road, with
              open bays during both 5:30 am and evening peak batches.
            </p>
            <dl className="grid grid-cols-1 gap-4 border-y border-line-light py-5">
              <div className="flex flex-col gap-1">
                <dt className="font-body text-sm text-muted-ink">Address</dt>
                <dd className="font-body text-base font-bold text-ink">{company.address}</dd>
              </div>
              {timings.map((row) => (
                <div key={row.day} className="flex items-baseline justify-between gap-4">
                  <dt className="font-body text-sm text-muted-ink">{row.day}</dt>
                  <dd className="font-body text-base font-semibold text-ink tabular-nums">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <div>
              <Button href={company.directionsHref} target="_blank" rel="noopener noreferrer">
                Get directions
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-photo border border-line-light bg-floor lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img
              src="/panchkula-map.svg"
              alt="Street map showing DAY ONE Fitness at SCO 118, Sector 20, Panchkula 134116 (demo)"
              width={800}
              height={600}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
