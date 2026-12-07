import { CalendarDays, Clock, MapPin, Phone, Sparkles } from 'lucide-react'
import type { BookingFormState, BookingTreatment } from '../../../types/booking'
import { siteConfig } from '../../../data/siteConfig'
import { parseDateKey } from '../../../lib/slots'

interface BookingSummaryProps {
  booking: BookingFormState
  treatment: BookingTreatment | undefined
}

function formatDate(dateKey: string | null): string {
  if (!dateKey) return 'Not selected'
  const date = parseDateKey(dateKey)
  if (!date) return 'Not selected'
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function BookingSummary({ booking, treatment }: BookingSummaryProps) {
  return (
    <aside
      aria-labelledby="booking-summary-heading"
      className="rounded-2xl border border-line bg-white p-5 shadow-sm lg:sticky lg:top-24"
    >
      <div className="flex items-center gap-2">
        <Sparkles aria-hidden="true" className="text-primary-deep" size={19} />
        <h2 id="booking-summary-heading" className="text-lg font-bold">
          Booking Summary
        </h2>
      </div>
      <dl className="mt-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-sm text-muted">Treatment</dt>
          <dd className="text-right text-sm font-medium text-ink">
            {treatment?.title ?? 'Not selected'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="inline-flex items-center gap-1.5 text-sm text-muted">
            <CalendarDays aria-hidden="true" size={15} />
            Date
          </dt>
          <dd className="text-right text-sm font-medium text-ink">
            {formatDate(booking.date)}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="inline-flex items-center gap-1.5 text-sm text-muted">
            <Clock aria-hidden="true" size={15} />
            Time
          </dt>
          <dd className="text-right text-sm font-medium text-ink">
            {booking.time ?? 'Not selected'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="text-sm text-muted">Patient</dt>
          <dd className="max-w-[60%] text-right text-sm font-medium text-ink">
            {booking.patient.fullName.trim() || 'Not entered'}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-line pt-4">
          <dt className="text-sm font-semibold text-ink">Estimated fee</dt>
          <dd className="text-right font-display text-base font-bold text-primary-deep">
            {treatment
              ? `PKR ${new Intl.NumberFormat('en-PK').format(treatment.feePkr)}`
              : '—'}
          </dd>
        </div>
      </dl>

      <div className="mt-5 rounded-xl bg-primary-light p-4">
        <h3 className="text-sm font-semibold text-ink">Clinic information</h3>
        <p className="mt-2 flex items-start gap-2 text-xs leading-5 text-muted">
          <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-primary-deep" size={14} />
          <span>
            {siteConfig.address.street}, {siteConfig.address.city}
          </span>
        </p>
        <a
          href={siteConfig.phoneHref}
          className="mt-2 inline-flex items-center gap-2 rounded text-xs font-medium text-primary-deep hover:text-navy"
        >
          <Phone aria-hidden="true" size={14} />
          {siteConfig.phone}
        </a>
        <p className="mt-2 text-xs leading-5 text-muted">
          {siteConfig.workingHours[0]?.days}: {siteConfig.workingHours[0]?.hours}
        </p>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted">
        Your appointment request is a demo and is not saved until booking is connected.
      </p>
    </aside>
  )
}

export default BookingSummary
