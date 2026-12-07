import { Star } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import useInView from '../../hooks/useInView'
import { patientReviews } from '../../data/homeContent'

function TestimonialsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="testimonials-heading" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          title="Kind Words From Our Patients"
          subtitle="A little reassurance from people who have visited our clinic."
          badge="Patient stories"
        />
        <div
          ref={ref}
          className={`home-reveal mt-12 grid gap-5 md:grid-cols-3 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {patientReviews.map((patient) => (
            <article
              key={patient.name}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm"
            >
              <div
                aria-label="5 out of 5 stars"
                className="flex gap-1 text-amber-400"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    size={17}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p className="mt-4 min-h-28 text-sm leading-7 text-muted">
                “{patient.review}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span
                  aria-hidden="true"
                  className="flex size-11 items-center justify-center rounded-full bg-primary-soft font-display text-sm font-bold text-primary-deep"
                >
                  {patient.initials}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{patient.name}</h3>
                  <p className="mt-0.5 text-xs text-muted">{patient.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted">
          Patient names and reviews shown are fictional examples.
        </p>
      </Container>
    </section>
  )
}

export default TestimonialsSection
