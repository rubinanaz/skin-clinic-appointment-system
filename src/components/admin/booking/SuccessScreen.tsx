import { Check, CalendarDays, Clock, Home, RotateCcw } from 'lucide-react'
import type { BookingFormState, BookingTreatment } from '../../../types/booking'
import Button from '../../ui/Button'
import Container from '../../ui/Container'
import { parseDateKey } from '../../../lib/slots'

interface SuccessScreenProps {
  referenceCode: string
  booking: BookingFormState
  treatment: BookingTreatment
  onBookAnother: () => void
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

function SuccessScreen({
  referenceCode,
  booking,
  treatment,
  onBookAnother,
}: SuccessScreenProps) {
  return (
    <section aria-labelledby="booking-success-heading" aria-live="polite">
      <Container className="max-w-3xl py-14 md:py-20">
        <div className="rounded-3xl border border-line bg-white px-5 py-9 text-center shadow-sm sm:px-10 sm:py-12">
          <span className="booking-success-mark mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Check aria-hidden="true" size={34} strokeWidth={2.5} />
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-success">
            Request received
          </p>
          <h2
            id="booking-success-heading"
            className="mt-2 text-3xl font-bold md:text-4xl"
          >
            Appointment request confirmed
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Thank you, {booking.patient.fullName}. Your demo booking details are
            shown below.
          </p>
          <p className="mt-5 inline-flex rounded-xl bg-primary-light px-4 py-2 font-mono text-sm font-semibold text-primary-deep">
            Reference: {referenceCode}
          </p>

          <dl className="mx-auto mt-8 grid max-w-xl gap-4 rounded-2xl bg-surface p-5 text-left sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-muted">Treatment</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">{treatment.title}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Estimated fee</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                PKR {new Intl.NumberFormat('en-PK').format(treatment.feePkr)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Appointment date</dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
                <CalendarDays aria-hidden="true" size={15} />
                {formatDate(booking.date)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Appointment time</dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
                <Clock aria-hidden="true" size={15} />
                {booking.time}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Patient</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.fullName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Phone</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.phone}
              </dd>
            </div>
            {booking.patient.email && (
              <div>
                <dt className="text-xs font-medium text-muted">Email</dt>
                <dd className="mt-1 break-all text-sm font-semibold text-ink">
                  {booking.patient.email}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-medium text-muted">Age</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.age}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Gender</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.gender}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">First visit</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.firstVisit ? 'Yes' : 'No'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">Contact consent</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {booking.patient.consent ? 'Agreed' : 'Not given'}
              </dd>
            </div>
            {booking.patient.notes && (
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium text-muted">Notes</dt>
                <dd className="mt-1 break-words text-sm font-semibold text-ink">
                  {booking.patient.notes}
                </dd>
              </div>
            )}
          </dl>
          <p className="mt-5 text-xs leading-5 text-muted">
            This is a frontend demo. The booking will not be saved or sent until
            the backend is connected.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={onBookAnother}>
              <RotateCcw aria-hidden="true" size={16} />
              Book Another Appointment
            </Button>
            <Button to="/">
              <Home aria-hidden="true" size={16} />
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default SuccessScreen
