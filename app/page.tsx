import { AboutIntro } from '@/components/home/about-intro'
import { CtaBand } from '@/components/home/cta-band'
import { FacilitiesTimings } from '@/components/home/facilities-timings'
import { FaqSection } from '@/components/home/faq-section'
import { FeaturedWork } from '@/components/home/featured-work'
import { Hero } from '@/components/home/hero'
import { MarqueeStrip } from '@/components/home/marquee-strip'
import { PlansSection } from '@/components/home/plans-section'
import { ProcessSection } from '@/components/home/process-section'
import { ServicesList } from '@/components/home/services-list'
import { Testimonials } from '@/components/home/testimonials'
import { TrainersSection } from '@/components/home/trainers-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <AboutIntro />
      <FeaturedWork />
      <ServicesList />
      <ProcessSection theme="light" surface />
      <TrainersSection />
      <PlansSection />
      <Testimonials />
      <FacilitiesTimings />
      <FaqSection />
      <CtaBand />
    </>
  )
}
