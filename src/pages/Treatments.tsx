import { useCallback, useMemo, useState } from 'react'
import {
  ArrowRight,
  Clock,
  Search,
  SearchX,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Treatment } from '../types/treatment'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import Modal from '../components/ui/Modal'
import PageHeader from '../components/ui/PageHeader'
import TreatmentIcon from '../components/treatments/TreatmentIcon'
import { useTreatments } from '../context/TreatmentsContext'

const categories = [
  'All',
  'Acne',
  'Hair',
  'Laser',
  'Anti-Aging',
  'Skin Care',
] as const

type TreatmentFilter = (typeof categories)[number]

const formatPrice = (price: number) =>
  `PKR ${new Intl.NumberFormat('en-PK').format(price)}`

function Treatments() {
  const { treatments } = useTreatments()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<TreatmentFilter>('All')
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null)

  const filteredTreatments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return treatments.filter((treatment) => {
      if (!treatment.visibleOnWebsite) return false
      const matchesCategory =
        activeCategory === 'All' || treatment.category === activeCategory
      const searchableText =
        `${treatment.title} ${treatment.category} ${treatment.description}`.toLowerCase()
      return matchesCategory && searchableText.includes(normalizedQuery)
    })
  }, [treatments, activeCategory, query])

  const closeModal = useCallback(() => setSelectedTreatment(null), [])

  return (
    <>
      <PageHeader
        title="Our Treatments"
        subtitle="Explore thoughtful skin and hair care options, guided by your needs and goals."
      />

      <section
        aria-labelledby="treatment-list-heading"
        className="bg-white py-16 md:py-24"
      >
        <Container>
          <h2 id="treatment-list-heading" className="sr-only">
            Browse skin and hair treatments
          </h2>
          <div className="mx-auto max-w-3xl">
            <label htmlFor="treatment-search" className="sr-only">
              Search treatments
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                size={19}
              />
              <input
                id="treatment-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search treatments..."
                className="h-12 w-full rounded-xl border border-line bg-white pl-11 pr-4 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
            <div
              role="group"
              aria-label="Filter treatments by category"
              className="mt-5 flex flex-wrap justify-center gap-2"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-primary-deep bg-primary-deep text-white'
                        : 'border-line bg-white text-muted hover:border-primary hover:text-primary-deep'
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredTreatments.length > 0 ? (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTreatments.map((treatment) => (
                <article
                  key={treatment.id}
                  className="group relative flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    type="button"
                    aria-label={`View details for ${treatment.title}`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-2xl"
                    onClick={() => setSelectedTreatment(treatment)}
                  />
                  <div className="pointer-events-none relative z-10 flex items-start justify-between gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep transition-colors group-hover:bg-primary group-hover:text-white">
                      <TreatmentIcon name={treatment.iconName} size={23} />
                    </span>
                    <Badge>{treatment.category}</Badge>
                  </div>
                  <h3 className="pointer-events-none relative z-10 mt-5 text-xl font-semibold text-ink">
                    {treatment.title}
                  </h3>
                  <p className="pointer-events-none relative z-10 mt-2 min-h-14 text-sm leading-7 text-muted">
                    {treatment.description}
                  </p>
                  <div className="pointer-events-none relative z-10 mt-4 flex items-center gap-2 text-sm text-muted">
                    <Clock aria-hidden="true" size={16} />
                    {treatment.duration}
                  </div>
                  <div className="pointer-events-none relative z-10 mt-5 flex items-end justify-between gap-2 border-t border-line pt-4">
                    <div>
                      <p className="text-xs font-medium text-muted">Starting from</p>
                      <p className="mt-1 font-display text-lg font-bold text-ink">
                        {formatPrice(treatment.startingPricePkr)}
                      </p>
                    </div>
                    <Link
                      to={`/book?treatment=${encodeURIComponent(treatment.id)}`}
                      className="pointer-events-auto relative z-20 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white transition-colors hover:bg-navy focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Book Now
                      <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary-deep">
                <SearchX aria-hidden="true" size={26} />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink">
                No treatments found
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Try another search term or choose a different category.
              </p>
            </div>
          )}
        </Container>
      </section>

      {selectedTreatment && (
        <Modal title={selectedTreatment.title} onClose={closeModal}>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{selectedTreatment.category}</Badge>
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <Clock aria-hidden="true" size={16} />
              {selectedTreatment.duration}
            </span>
          </div>
          <p className="mt-5 text-base leading-7 text-muted">
            {selectedTreatment.fullDescription}
          </p>
          <h3 className="mt-6 text-lg font-semibold text-ink">
            Potential benefits
          </h3>
          <ul className="mt-3 space-y-2.5">
            {selectedTreatment.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-success">
                  <ArrowRight aria-hidden="true" size={13} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl bg-surface p-4">
            <p className="text-sm font-semibold text-ink">Session information</p>
            <p className="mt-1 text-sm leading-6 text-muted">
              {selectedTreatment.sessionInfo}
            </p>
          </div>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium text-muted">Starting from</p>
              <p className="mt-1 font-display text-xl font-bold text-ink">
                {formatPrice(selectedTreatment.startingPricePkr)}
              </p>
            </div>
            <Button to={`/book?treatment=${encodeURIComponent(selectedTreatment.id)}`}>
              Book Appointment
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}

export default Treatments
