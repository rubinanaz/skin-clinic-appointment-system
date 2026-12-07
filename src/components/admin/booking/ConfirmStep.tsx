import { ArrowRight, CalendarDays, Clock, Pencil } from 'lucide-react'
import type {
  BookingFormState,
  BookingStep,
  BookingTreatment,
} from '../../../types/booking'
import type { ReactNode } from 'react'
import Button from '../../ui/Button'
import { parseDateKey } from '../../../lib/slots'

interface ConfirmStepProps {
  booking: BookingFormState
  treatment: BookingTreatment
  isLoading: boolean
  onEdit: (step: BookingStep) => void
  onConfirm: () => void
}

interface ReviewBlockProps {
  title: string
  step: BookingStep
  onEdit: (step: BookingStep) => void
  children: ReactNode
}

function ReviewBlock({ title, step, onEdit, children }: ReviewBlockProps) {
  return (
    <section className="rounded-2xl border border-line p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">{title}</h3>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-primary-deep hover:bg-primary-light"
          onClick={() => onEdit(step)}
        >
          <Pencil aria-hidden="true" size={14} />
          Edit
        </button>
      </div>
      <div className="mt-3 text-sm leading-6 text-muted">{children}</div>
    </section>
  )
}

function formatDate(dateKey: string | null): string {
  if (!dateKey) return 'Not selected'
  const date = parseDateKey(dateKey)
  if (!date) return 'Not selected'
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function ConfirmStep({
  booking,
  treatment,
  isLoading,
  onEdit,
  onConfirm,
}: ConfirmStepProps) {
  const firstVisit =
    booking.patient.firstVisit === null
      ? 'Not selected'
      : booking.patient.firstVisit
        ? 'Yes'
        : 'No'

  return (
    <section aria-labelledby="confirm-step-heading" aria-live="polite">
      <h2 id="confirm-step-heading" className="text-2xl font-bold">
        Review your appointment
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Check the details below. You can edit any section before confirming.
      </p>

      <div className="mt-6 space-y-4">
        <ReviewBlock title="Treatment" step={1} onEdit={onEdit}>
          <p className="font-medium text-ink">{treatment.title}</p>
          <p>{treatment.duration}</p>
          <p className="mt-1 font-semibold text-primary-deep">
            Estimated fee: PKR {new Intl.NumberFormat('en-PK').format(treatment.feePkr)}
          </p>
        </ReviewBlock>

        <ReviewBlock title="Date & Time" step={2} onEdit={onEdit}>
          <p className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" size={15} />
            {formatDate(booking.date)}
          </p>
          <p className="mt-1 flex items-center gap-2">
            <Clock aria-hidden="true" size={15} />
            {booking.time ?? 'Not selected'}
          </p>
        </ReviewBlock>

        <ReviewBlock title="Patient details" step={3} onEdit={onEdit}>
          <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
            <div>
              <dt className="inline font-medium text-ink">Name: </dt>
              <dd className="inline">{booking.patient.fullName}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink">Phone: </dt>
              <dd className="inline">{booking.patient.phone}</dd>
            </div>
            {booking.patient.email && (
              <div>
                <dt className="inline font-medium text-ink">Email: </dt>
                <dd className="inline break-all">{booking.patient.email}</dd>
              </div>
            )}
            <div>
              <dt className="inline font-medium text-ink">Age: </dt>
              <dd className="inline">{booking.patient.age}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink">Gender: </dt>
              <dd className="inline">{booking.patient.gender}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink">First visit: </dt>
              <dd className="inline">{firstVisit}</dd>
            </div>
            <div>
              <dt className="inline font-medium text-ink">Contact consent: </dt>
              <dd className="inline">
                {booking.patient.consent ? 'Agreed' : 'Not given'}
              </dd>
            </div>
            {booking.patient.notes && (
              <div className="sm:col-span-2">
                <dt className="inline font-medium text-ink">Notes: </dt>
                <dd className="inline break-words">{booking.patient.notes}</dd>
              </div>
            )}
          </dl>
        </ReviewBlock>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted">
          Your details are only kept in this page for now.
        </p>
        <Button
          type="button"
          size="lg"
          disabled={isLoading}
          onClick={onConfirm}
        >
          {isLoading ? 'Confirming…' : 'Confirm Appointment'}
          {isLoading ? (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            />
          ) : (
            <ArrowRight aria-hidden="true" size={17} />
          )}
        </Button>
      </div>
    </section>
  )
}

export default ConfirmStep
