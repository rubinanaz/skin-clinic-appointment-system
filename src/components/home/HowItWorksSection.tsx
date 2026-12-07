import {
  CalendarCheck,
  MapPin,
  Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import useInView from '../../hooks/useInView'
import { visitSteps } from '../../data/homeContent'

const stepIcons: Record<(typeof visitSteps)[number]['iconName'], LucideIcon> = {
  CalendarCheck,
  MapPin,
  Sparkles,
}

function HowItWorksSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="steps-heading" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          id="steps-heading"
          title="Your Care, Made Simple"
          subtitle="From your first question to your clinic visit, we make every step feel easy."
          badge="How it works"
        />
        <div
          ref={ref}
          className={`home-reveal relative mt-12 ${isInView ? 'is-visible' : ''}`}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-6 top-8 border-l-2 border-dashed border-primary/25 md:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-6 hidden border-t-2 border-dashed border-primary/25 md:block"
          />
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
            {visitSteps.map((step) => {
              const Icon = stepIcons[step.iconName]
              return (
                <li
                  key={step.number}
                  className="relative z-10 flex items-start gap-4 md:flex-col md:items-center md:text-center"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-primary-deep font-display text-sm font-bold text-white shadow-sm">
                    {step.number}
                  </span>
                  <div className="pt-1 md:pt-3">
                    <Icon
                      aria-hidden="true"
                      className="mb-3 text-primary-deep md:mx-auto"
                      size={25}
                    />
                    <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-7 text-muted md:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export default HowItWorksSection
