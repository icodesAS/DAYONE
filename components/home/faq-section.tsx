import { Accordion } from '@/components/ui/accordion'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { faqs } from '@/lib/data'

export function FaqSection() {
  return (
    <Section theme="light" surface aria-labelledby="home-faq-heading">
      <Container className="flex flex-col gap-10 md:gap-12">
        <h2 id="home-faq-heading" className="type-h2 text-balance">
          Questions people ask
        </h2>
        <Accordion items={faqs} />
      </Container>
    </Section>
  )
}
