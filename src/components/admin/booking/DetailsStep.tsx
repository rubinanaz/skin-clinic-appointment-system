import { useId } from 'react'
import type {
  BookingFieldErrors,
  BookingGender,
  BookingPatient,
} from '../../../types/booking'
import FormField from '../../ui/FormField'

interface DetailsStepProps {
  patient: BookingPatient
  errors: BookingFieldErrors
  onChange: <K extends keyof BookingPatient>(
    field: K,
    value: BookingPatient[K],
  ) => void
  onBlur: (field: keyof BookingPatient) => void
}

const genderOptions: { value: BookingGender; label: string }[] = [
  { value: 'Female', label: 'Female' },
  { value: 'Male', label: 'Male' },
  { value: 'Non-binary', label: 'Non-binary' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

function isBookingGender(value: string): value is BookingGender {
  return genderOptions.some((option) => option.value === value)
}

function DetailsStep({ patient, errors, onChange, onBlur }: DetailsStepProps) {
  const radioGroupId = useId()
  const firstVisitErrorId = `${radioGroupId}-first-visit-error`
  const consentErrorId = `${radioGroupId}-consent-error`

  return (
    <section aria-labelledby="details-step-heading">
      <h2 id="details-step-heading" className="text-2xl font-bold">
        Your details
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Share a few details so our team can prepare for your visit.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <FormField
          id="booking-name"
          label="Full Name"
          value={patient.fullName}
          error={errors.fullName}
          autoComplete="name"
          placeholder="Your full name"
          onChange={(value) => onChange('fullName', value)}
          onBlur={() => onBlur('fullName')}
        />
        <FormField
          id="booking-phone"
          label="Phone"
          type="tel"
          value={patient.phone}
          error={errors.phone}
          autoComplete="tel"
          placeholder="Your phone number"
          onChange={(value) => onChange('phone', value)}
          onBlur={() => onBlur('phone')}
        />
        <FormField
          id="booking-email"
          label="Email (optional)"
          type="email"
          required={false}
          value={patient.email}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
          onChange={(value) => onChange('email', value)}
          onBlur={() => onBlur('email')}
        />
        <FormField
          id="booking-age"
          label="Age"
          type="number"
          min={1}
          max={120}
          value={patient.age}
          error={errors.age}
          placeholder="Your age"
          onChange={(value) => onChange('age', value)}
          onBlur={() => onBlur('age')}
        />
        <FormField
          id="booking-gender"
          label="Gender"
          control="select"
          value={patient.gender}
          error={errors.gender}
          placeholder="Choose an option"
          options={genderOptions}
          onChange={(value) =>
            onChange('gender', isBookingGender(value) ? value : '')
          }
          onBlur={() => onBlur('gender')}
        />
        <fieldset
          role="radiogroup"
          aria-labelledby={`${radioGroupId}-first-visit-label`}
          aria-describedby={errors.firstVisit ? firstVisitErrorId : undefined}
          aria-invalid={Boolean(errors.firstVisit)}
          className="min-w-0"
        >
          <legend
            id={`${radioGroupId}-first-visit-label`}
            className="mb-2 block text-sm font-medium text-ink"
          >
            Is this your first visit?
          </legend>
          <div
            className={`flex h-12 items-center gap-5 rounded-xl border px-4 ${
              errors.firstVisit ? 'border-danger' : 'border-line'
            }`}
          >
            {[{ label: 'Yes', value: true }, { label: 'No', value: false }].map(
              (option) => (
                <label
                  key={option.label}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink"
                >
                  <input
                    type="radio"
                    name="firstVisit"
                    value={option.label}
                    checked={patient.firstVisit === option.value}
                    onChange={() => onChange('firstVisit', option.value)}
                    onBlur={() => onBlur('firstVisit')}
                    className="size-4 accent-primary-deep"
                  />
                  {option.label}
                </label>
              ),
            )}
          </div>
          {errors.firstVisit && (
            <p id={firstVisitErrorId} className="mt-1.5 text-sm text-danger">
              {errors.firstVisit}
            </p>
          )}
        </fieldset>
        <div className="sm:col-span-2">
          <FormField
            id="booking-notes"
            label="Notes or skin concern (optional)"
            control="textarea"
            required={false}
            maxLength={300}
            value={patient.notes}
            placeholder="Tell us briefly what you would like help with"
            rows={4}
            onChange={(value) => onChange('notes', value)}
            onBlur={() => onBlur('notes')}
          />
          <p aria-live="polite" className="mt-1.5 text-right text-xs text-muted">
            {patient.notes.length}/300 characters
          </p>
        </div>
        <div className="sm:col-span-2">
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-surface p-4 text-sm leading-6 text-ink ${
              errors.consent ? 'border-danger' : 'border-line'
            }`}
          >
            <input
              type="checkbox"
              checked={patient.consent}
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? consentErrorId : undefined}
              onChange={(event) => onChange('consent', event.target.checked)}
              onBlur={() => onBlur('consent')}
              className="mt-1 size-4 shrink-0 accent-primary-deep"
            />
            <span>
              I agree to be contacted about this appointment
              <span aria-hidden="true" className="ml-1 text-danger">
                *
              </span>
            </span>
          </label>
          {errors.consent && (
            <p id={consentErrorId} className="mt-1.5 text-sm text-danger">
              {errors.consent}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default DetailsStep
