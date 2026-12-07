import { CalendarClock, CheckCircle2, Home, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'
import Container from '../ui/Container'
import type { AppointmentRequest } from '../../types/appointmentRequest'

interface RequestSuccessProps {
  request: AppointmentRequest
  treatmentTitle: string
  onSendAnother: () => void
}

function getPreferenceLabel(value: string, fallback: string): string {
  if (!value) return fallback
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function RequestSuccess({
  request,
  treatmentTitle,
  onSendAnother,
}: RequestSuccessProps) {
  return (
    <section
      aria-labelledby="request-success-heading"
      aria-live="polite"
      className="bg-surface py-12 md:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 aria-hidden="true" size={38} />
            </span>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-primary-deep">
              Request received
            </p>
            <h2
              id="request-success-heading"
              className="mt-2 text-3xl font-bold text-ink"
            >
              Thank you, {request.fullName.split(' ')[0]}.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
              Our team will confirm your appointment date and time on WhatsApp,
              SMS or email shortly.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-primary/15 bg-primary-light p-5 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-primary-deep">
              Your reference code
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-wide text-ink">
              {request.referenceCode}
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-lg font-semibold text-ink">Request summary</h3>
            <dl className="mt-4 grid gap-x-8 gap-y-4 rounded-2xl border border-line p-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-muted">Treatment/Concern</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{treatmentTitle}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Appointment time</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <CalendarClock aria-hidden="true" size={16} className="text-primary-deep" />
                  To be confirmed by our team
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Name</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{request.fullName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Phone/WhatsApp</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{request.phone}</dd>
              </div>
              {request.email && (
                <div>
                  <dt className="text-xs font-medium text-muted">Email</dt>
                  <dd className="mt-1 break-all text-sm font-semibold text-ink">
                    {request.email}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-medium text-muted">Age and gender</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {request.age}, {request.gender}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Preferred day</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {getPreferenceLabel(request.preferredDay, 'No preference')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Preferred time</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {getPreferenceLabel(request.preferredTime, 'No preference')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Contact me by</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {request.contactMethod}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">First visit</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">
                  {request.firstVisit ? 'Yes' : 'No'}
                </dd>
              </div>
              {request.message && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-muted">Message</dt>
                  <dd className="mt-1 break-words text-sm font-semibold text-ink">
                    {request.message}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={onSendAnother}>
              <RotateCcw aria-hidden="true" size={16} />
              Send Another Request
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

export default RequestSuccess
