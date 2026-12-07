import Container from '../ui/Container'
import useInView from '../../hooks/useInView'
import { clinicStats } from '../../data/homeContent'

function StatsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-label="Clinic at a glance" className="bg-primary-deep py-10 md:py-12">
      <Container>
        <div
          ref={ref}
          className={`home-reveal grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {clinicStats.map(({ value, label }) => (
            <div key={label} className="text-center text-white">
              <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-sky-100">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default StatsSection
