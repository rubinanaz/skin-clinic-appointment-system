import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import useInView from '../../hooks/useInView'
import { useTreatments } from '../../context/TreatmentsContext'
import TreatmentIcon from '../treatments/TreatmentIcon'

function TreatmentsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const { treatments } = useTreatments()

  return (
    <section aria-labelledby="treatments-heading" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeading
          id="treatments-heading"
          title="Our Skin Treatments"
          subtitle="Expert care for the skin and hair concerns that matter to you."
          badge="Care made personal"
        />
        <div
          ref={ref}
          className={`home-reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {treatments.filter((treatment) => treatment.visibleOnWebsite).slice(0, 6).map((treatment) => {
            return (
              <article
                key={treatment.id}
                className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary-deep transition-colors group-hover:bg-primary group-hover:text-white">
                  <TreatmentIcon name={treatment.iconName} size={23} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink">
                  {treatment.title}
                </h3>
                <p className="mt-2 min-h-14 text-sm leading-7 text-muted">
                  {treatment.description}
                </p>
                <Link
                  to="/treatments"
                  className="mt-4 inline-flex items-center gap-2 rounded text-sm font-semibold text-primary-deep transition-colors hover:text-primary"
                >
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            )
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/treatments" variant="outline">
            View All Treatments
            <ArrowRight aria-hidden="true" size={17} />
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default TreatmentsSection
