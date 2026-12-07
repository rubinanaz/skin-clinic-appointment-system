import {
  CalendarDays,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import useInView from '../../hooks/useInView'
import { clinicFeatures } from '../../data/homeContent'

const featureIcons: Record<(typeof clinicFeatures)[number]['iconName'], LucideIcon> = {
  CalendarDays,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Wallet,
}

function WhyChooseUsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="features-heading" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          id="features-heading"
          title="Why Choose DermaCare?"
          subtitle="Expertise, comfort, and care that keeps your needs at the center."
          badge="The DermaCare difference"
        />
        <div
          ref={ref}
          className={`home-reveal mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {clinicFeatures.map(({ title, iconName }) => {
            const Icon = featureIcons[iconName]
            return (
              <article
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <h3 className="text-base font-semibold text-ink">{title}</h3>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUsSection
