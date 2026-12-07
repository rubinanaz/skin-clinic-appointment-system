import { Check, Clock } from 'lucide-react'
import type { BookingTreatment } from '../../../types/booking'
import TreatmentIcon from '../../treatments/TreatmentIcon'

interface TreatmentStepProps {
  options: BookingTreatment[]
  selectedTreatmentId: string | null
  onSelect: (treatmentId: string) => void
}

const formatPrice = (price: number) =>
  `PKR ${new Intl.NumberFormat('en-PK').format(price)}`

function TreatmentStep({
  options,
  selectedTreatmentId,
  onSelect,
}: TreatmentStepProps) {
  return (
    <section aria-labelledby="treatment-step-heading">
      <h2 id="treatment-step-heading" className="text-2xl font-bold">
        Choose your treatment
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Select the service you would like to discuss with our dermatologist.
      </p>
      <div
        role="radiogroup"
        aria-labelledby="treatment-step-heading"
        className="mt-6 grid gap-3 sm:grid-cols-2"
      >
        {options.map((option) => {
          const isSelected = selectedTreatmentId === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`flex min-h-28 items-start gap-3 rounded-2xl border p-4 text-left transition-all hover:border-primary ${
                isSelected
                  ? 'border-primary bg-primary-light ring-1 ring-primary'
                  : 'border-line bg-white'
              }`}
              onClick={() => onSelect(option.id)}
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                  isSelected
                    ? 'bg-primary-deep text-white'
                    : 'bg-primary-soft text-primary-deep'
                }`}
              >
                <TreatmentIcon name={option.iconName} size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-2">
                  <span className="font-semibold leading-5 text-ink">
                    {option.title}
                  </span>
                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="shrink-0 text-primary-deep"
                      size={17}
                    />
                  )}
                </span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden="true" size={13} />
                    {option.duration}
                  </span>
                  <span>{formatPrice(option.feePkr)}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default TreatmentStep
