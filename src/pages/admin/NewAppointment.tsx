import { useMemo, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  ConfirmStep,
  DateTimeStep,
  DetailsStep,
  Stepper,
  TreatmentStep,
} from '../../components/admin/booking'
import ConfirmationPanel from '../../components/admin/ConfirmationPanel'
import { useAppointments } from '../../context/AppointmentsContext'
import { useAvailability } from '../../context/AvailabilityContext'
import { useToast } from '../../context/ToastContext'
import { useTreatments } from '../../context/TreatmentsContext'
import { isAvailableSlot } from '../../lib/slots'
import type { AppointmentRequest } from '../../types/appointmentRequest'
import type {
  BookingFieldErrors,
  BookingFormState,
  BookingPatient,
  BookingStep,
  BookingTreatment,
} from '../../types/booking'

const initialPatient: BookingPatient = {
  fullName: '',
  phone: '',
  email: '',
  age: '',
  gender: '',
  firstVisit: null,
  notes: '',
  consent: false,
}

function validatePatient(patient: BookingPatient): BookingFieldErrors {
  const errors: BookingFieldErrors = {}
  if (!patient.fullName.trim()) errors.fullName = 'Enter the patient’s name.'
  if (patient.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Enter a phone number with at least 10 digits.'
  }
  if (
    patient.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email.trim())
  ) {
    errors.email = 'Enter a valid email address.'
  }
  const age = Number(patient.age)
  if (!Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = 'Age must be a whole number between 1 and 120.'
  }
  if (!patient.gender) errors.gender = 'Select the patient’s gender.'
  if (patient.firstVisit === null) errors.firstVisit = 'Select an answer.'
  if (!patient.consent) errors.consent = 'Contact consent is required.'
  return errors
}

function makeReferenceCode(): string {
  return `DC-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`
}

function NewAppointment() {
  const { treatments } = useTreatments()
  const { requests, addRequest } = useAppointments()
  const availability = useAvailability()
  const { showToast } = useToast()
  const treatmentOptions = useMemo<BookingTreatment[]>(
    () =>
      treatments.map((treatment) => ({
        id: treatment.id,
        title: treatment.title,
        duration: treatment.duration,
        feePkr: treatment.startingPricePkr,
        iconName: treatment.iconName,
      })),
    [treatments],
  )
  const [form, setForm] = useState<BookingFormState>({
    treatmentId: null,
    date: null,
    time: null,
    patient: initialPatient,
  })
  const [step, setStep] = useState<BookingStep>(1)
  const [errors, setErrors] = useState<BookingFieldErrors>({})
  const [createdRequest, setCreatedRequest] = useState<AppointmentRequest | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const selectedTreatment = treatmentOptions.find(
    (treatment) => treatment.id === form.treatmentId,
  )

  const updatePatient = <K extends keyof BookingPatient>(
    field: K,
    value: BookingPatient[K],
  ) => {
    setForm((current) => ({
      ...current,
      patient: { ...current.patient, [field]: value },
    }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const canAdvance = () => {
    if (step === 1) return treatmentOptions.some((item) => item.id === form.treatmentId)
    if (step === 2) {
      if (!form.date || !form.time) return false
      return isAvailableSlot(
        form.date,
        form.time,
        availability,
        requests,
        new Date(),
      )
    }
    if (step === 3) {
      const nextErrors = validatePatient(form.patient)
      setErrors(nextErrors)
      return Object.keys(nextErrors).length === 0
    }
    return true
  }

  const goNext = () => {
    if (!canAdvance()) {
      if (step === 2) {
        showToast('Choose an available appointment date and time.', 'error')
      } else if (step === 1) {
        showToast('Choose a treatment to continue.', 'error')
      }
      return
    }
    setStep((current) => (current < 4 ? (current + 1) as BookingStep : current))
  }

  const handleConfirm = () => {
    if (
      !selectedTreatment ||
      !form.date ||
      !form.time ||
      Object.keys(validatePatient(form.patient)).length > 0
    ) {
      showToast('Review the appointment details and try again.', 'error')
      setStep(3)
      return
    }
    if (!isAvailableSlot(form.date, form.time, availability, requests, new Date())) {
      showToast('That time was just booked. Choose another appointment slot.', 'error')
      setStep(2)
      setForm((current) => ({ ...current, time: null }))
      return
    }

    const request: AppointmentRequest = {
      id: `request-${Date.now()}`,
      referenceCode: makeReferenceCode(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      fullName: form.patient.fullName.trim(),
      phone: form.patient.phone.trim(),
      email: form.patient.email.trim(),
      age: Number(form.patient.age),
      gender: form.patient.gender || 'Prefer not to say',
      treatmentId: selectedTreatment.id,
      preferredDay: 'any-day',
      preferredTime: 'any-time',
      contactMethod: 'WhatsApp',
      firstVisit: form.patient.firstVisit ?? false,
      message: form.patient.notes.trim(),
      consent: form.patient.consent,
      confirmedDate: form.date,
      confirmedTime: form.time,
    }
    addRequest(request)
    setCreatedRequest(request)
    showToast('New appointment added to today’s schedule.')
  }

  if (createdRequest && selectedTreatment) {
    return (
      <section aria-labelledby="new-appointment-success" aria-live="polite" className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-line bg-white p-6 text-center shadow-sm sm:p-10">
          <CheckCircle2 aria-hidden="true" size={48} className="mx-auto text-emerald-600" />
          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Appointment confirmed
          </p>
          <h2 id="new-appointment-success" className="mt-2 text-2xl font-bold text-ink">
            {createdRequest.fullName} is booked
          </h2>
          <p className="mt-2 text-sm text-muted">
            {selectedTreatment.title} · {createdRequest.confirmedDate} at {createdRequest.confirmedTime}
          </p>
          <p className="mt-4 inline-flex rounded-lg bg-primary-light px-3 py-2 font-mono text-sm font-semibold text-primary-deep">
            Reference: {createdRequest.referenceCode}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" className="min-h-11 rounded-xl bg-primary-deep px-5 text-sm font-semibold text-white" onClick={() => setShowConfirmation(true)}>
              Send Confirmation
            </button>
            <Link to="/admin/appointments" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-semibold text-ink">
              View appointments
            </Link>
          </div>
          {showConfirmation && (
            <ConfirmationPanel
              request={createdRequest}
              onClose={() => setShowConfirmation(false)}
            />
          )}
        </div>
      </section>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-ink">New Appointment</h2>
        <p className="mt-1 text-sm leading-6 text-muted">
          Book a patient directly by phone or in person.
        </p>
      </header>
      <div className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-7">
        <Stepper currentStep={step} onStepSelect={setStep} />
        <div className="mt-8">
          {step === 1 && (
            <TreatmentStep
              options={treatmentOptions}
              selectedTreatmentId={form.treatmentId}
              onSelect={(treatmentId) =>
                setForm((current) => ({ ...current, treatmentId }))
              }
            />
          )}
          {step === 2 && (
            <DateTimeStep
              selectedDate={form.date}
              selectedTime={form.time}
              onSelectDate={(date) =>
                setForm((current) => ({ ...current, date, time: null }))
              }
              onSelectTime={(time) =>
                setForm((current) => ({ ...current, time }))
              }
            />
          )}
          {step === 3 && (
            <DetailsStep
              patient={form.patient}
              errors={errors}
              onChange={updatePatient}
              onBlur={(field) => {
                if (field === 'notes') return
                const nextErrors = validatePatient(form.patient)
                setErrors((current) => ({
                  ...current,
                  [field]: nextErrors[field],
                }))
              }}
            />
          )}
          {step === 4 && selectedTreatment && (
            <ConfirmStep
              booking={form}
              treatment={selectedTreatment}
              isLoading={false}
              onEdit={setStep}
              onConfirm={handleConfirm}
            />
          )}
        </div>
        {step < 4 && (
          <div className="mt-8 flex justify-between border-t border-line pt-5">
            <button
              type="button"
              disabled={step === 1}
              className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink disabled:opacity-40"
              onClick={() => setStep((current) => Math.max(1, current - 1) as BookingStep)}
            >
              Back
            </button>
            <button
              type="button"
              className="min-h-11 rounded-xl bg-primary-deep px-5 text-sm font-semibold text-white"
              onClick={goNext}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default NewAppointment
