import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import FormField from '../ui/FormField'
import useRequestForm from '../../hooks/useRequestForm'
import type {
  AppointmentGender,
  AppointmentRequest,
  ContactMethod,
  PreferredDay,
  PreferredTime,
} from '../../types/appointmentRequest'
import type { BookingTreatment } from '../../types/booking'

interface SelectOption<Value extends string = string> {
  value: Value
  label: string
}

interface RequestFormProps {
  initialTreatmentId: string | null
  treatmentOptions: BookingTreatment[]
  onSuccess: (request: AppointmentRequest) => void
}

const genderOptions: SelectOption<AppointmentGender>[] = [
  { value: 'Female', label: 'Female' },
  { value: 'Male', label: 'Male' },
  { value: 'Non-binary', label: 'Non-binary' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

const preferredDayOptions: SelectOption<PreferredDay>[] = [
  { value: 'any-day', label: 'Any day' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
]

const preferredTimeOptions: SelectOption<PreferredTime>[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
  { value: 'any-time', label: 'Any time' },
]

const contactMethodOptions: SelectOption<ContactMethod>[] = [
  { value: 'WhatsApp', label: 'WhatsApp' },
  { value: 'SMS', label: 'SMS' },
  { value: 'Email', label: 'Email' },
  { value: 'Phone call', label: 'Phone call' },
]

function getOptionValue<Value extends string>(
  value: string,
  options: readonly SelectOption<Value>[],
): Value | '' {
  return options.find((option) => option.value === value)?.value ?? ''
}

function createReferenceCode(): string {
  const suffix = Math.random().toString(36).slice(2, 8).padEnd(6, '0')
  return `DC-REQ-${new Date().getFullYear()}-${suffix.toUpperCase()}`
}

function RequestForm({
  initialTreatmentId,
  treatmentOptions,
  onSuccess,
}: RequestFormProps) {
  const { values, errors, updateField, validate } =
    useRequestForm(initialTreatmentId, treatmentOptions)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const requestFields = validate()
    if (!requestFields || isSubmitting) return

    setIsSubmitting(true)
    timerRef.current = setTimeout(() => {
      const referenceCode = createReferenceCode()
      // Real saving and notifications will be handled by the backend later.
      onSuccess({
        ...requestFields,
        id: `request-${Date.now()}`,
        referenceCode,
        status: 'pending',
        createdAt: new Date().toISOString(),
      })
      setIsSubmitting(false)
    }, 1000)
  }

  const selectOptions: SelectOption[] = treatmentOptions.map(
    ({ id, title }) => ({ value: id, label: title }),
  )
  const errorCount = Object.keys(errors).length

  return (
    <article className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8">
      <div>
        <h2 className="text-2xl font-bold text-ink">Send an appointment request</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Share a few details and our team will contact you to arrange a suitable time.
        </p>
      </div>

      <form noValidate className="mt-6" onSubmit={handleSubmit}>
        {errorCount > 0 && (
          <p role="alert" className="sr-only">
            Please review the highlighted fields in the request form.
          </p>
        )}
        <fieldset
          disabled={isSubmitting}
          className="min-w-0 space-y-5 disabled:opacity-70"
        >
          <legend className="sr-only">Appointment request details</legend>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="request-full-name"
              label="Full Name"
              value={values.fullName}
              error={errors.fullName}
              autoComplete="name"
              placeholder="Your full name"
              onChange={(value) => updateField('fullName', value)}
            />
            <FormField
              id="request-phone"
              label="Phone/WhatsApp"
              type="tel"
              value={values.phone}
              error={errors.phone}
              autoComplete="tel"
              placeholder="Your phone or WhatsApp number"
              onChange={(value) => updateField('phone', value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="request-email"
              label="Email"
              type="email"
              value={values.email}
              error={errors.email}
              required={false}
              autoComplete="email"
              placeholder="you@example.com"
              onChange={(value) => updateField('email', value)}
            />
            <FormField
              id="request-age"
              label="Age"
              type="number"
              min={1}
              max={120}
              value={values.age}
              error={errors.age}
              placeholder="Your age"
              onChange={(value) => updateField('age', value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="request-gender"
              label="Gender"
              control="select"
              value={values.gender}
              error={errors.gender}
              placeholder="Choose your gender"
              options={genderOptions}
              onChange={(value) =>
                updateField('gender', getOptionValue(value, genderOptions))
              }
            />
            <FormField
              id="request-treatment"
              label="Treatment/Concern"
              control="select"
              value={values.treatmentId}
              error={errors.treatmentId}
              placeholder="Choose a treatment or concern"
              options={selectOptions}
              onChange={(value) => updateField('treatmentId', value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <FormField
                id="request-preferred-day"
                label="Preferred day"
                control="select"
                value={values.preferredDay}
                error={errors.preferredDay}
                required={false}
                placeholder="No preference"
                options={preferredDayOptions}
                onChange={(value) =>
                  updateField(
                    'preferredDay',
                    getOptionValue(value, preferredDayOptions),
                  )
                }
              />
              <p className="mt-1.5 text-xs leading-5 text-muted">
                Our team will confirm the final time.
              </p>
            </div>
            <div>
              <FormField
                id="request-preferred-time"
                label="Preferred time"
                control="select"
                value={values.preferredTime}
                error={errors.preferredTime}
                required={false}
                placeholder="No preference"
                options={preferredTimeOptions}
                onChange={(value) =>
                  updateField(
                    'preferredTime',
                    getOptionValue(value, preferredTimeOptions),
                  )
                }
              />
              <p className="mt-1.5 text-xs leading-5 text-muted">
                Our team will confirm the final time.
              </p>
            </div>
          </div>

          <FormField
            id="request-contact-method"
            label="Contact me by"
            control="select"
            value={values.contactMethod}
            error={errors.contactMethod}
            placeholder="Choose how we should contact you"
            options={contactMethodOptions}
            onChange={(value) =>
              updateField('contactMethod', getOptionValue(value, contactMethodOptions))
            }
          />

          <fieldset
            aria-describedby={errors.firstVisit ? 'request-first-visit-error' : undefined}
            aria-invalid={Boolean(errors.firstVisit)}
            className="min-w-0"
          >
            <legend className="text-sm font-medium text-ink">
              First visit <span aria-hidden="true" className="text-danger">*</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {[
                { label: 'Yes', value: true },
                { label: 'No', value: false },
              ].map(({ label, value }) => (
                <label
                  key={label}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 text-sm text-ink transition-colors hover:border-primary"
                >
                  <input
                    type="radio"
                    name="request-first-visit"
                    value={label.toLowerCase()}
                    checked={values.firstVisit === value}
                    aria-invalid={Boolean(errors.firstVisit)}
                    aria-describedby={
                      errors.firstVisit ? 'request-first-visit-error' : undefined
                    }
                    className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    onChange={() => updateField('firstVisit', value)}
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.firstVisit && (
              <p id="request-first-visit-error" className="mt-1.5 text-sm text-danger">
                {errors.firstVisit}
              </p>
            )}
          </fieldset>

          <div>
            <FormField
              id="request-message"
              label="Message"
              control="textarea"
              value={values.message}
              error={errors.message}
              required={false}
              maxLength={300}
              placeholder="Share any details you would like our team to know."
              rows={4}
              onChange={(value) => updateField('message', value)}
            />
            <p className="mt-1.5 text-right text-xs text-muted">
              {values.message.length}/300 characters
            </p>
          </div>

          <div>
            <label
              htmlFor="request-consent"
              className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink"
            >
              <input
                id="request-consent"
                type="checkbox"
                checked={values.consent}
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'request-consent-error' : undefined}
                className="mt-1 size-4 shrink-0 rounded border-line accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onChange={(event) => updateField('consent', event.target.checked)}
              />
              <span>
                I agree to be contacted about this appointment request.
                <span aria-hidden="true" className="ml-1 text-danger">
                  *
                </span>
              </span>
            </label>
            {errors.consent && (
              <p id="request-consent-error" className="mt-1.5 text-sm text-danger">
                {errors.consent}
              </p>
            )}
          </div>
        </fieldset>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="mt-6 w-full sm:w-auto"
        >
          {isSubmitting ? 'Sending request...' : 'Send Request'}
          {!isSubmitting && <ArrowRight aria-hidden="true" size={17} />}
        </Button>
      </form>
    </article>
  )
}

export default RequestForm
