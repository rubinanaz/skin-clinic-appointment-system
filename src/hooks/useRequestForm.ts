import { useState } from 'react'
import type {
  AppointmentRequestFieldErrors,
  AppointmentRequestFields,
  AppointmentRequestFormValues,
} from '../types/appointmentRequest'
import { bookingTreatmentOptions } from '../data/bookingOptions'
import type { BookingTreatment } from '../types/booking'

function createInitialValues(
  initialTreatmentId: string | null,
  treatmentOptions: readonly BookingTreatment[],
): AppointmentRequestFormValues {
  const validTreatmentId = treatmentOptions.find(
    (treatment) => treatment.id === initialTreatmentId,
  )
  return {
    fullName: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    treatmentId: validTreatmentId?.id ?? '',
    preferredDay: '',
    preferredTime: '',
    contactMethod: '',
    firstVisit: null,
    message: '',
    consent: false,
  }
}

function validateRequest(
  values: AppointmentRequestFormValues,
  treatmentOptions: readonly BookingTreatment[],
): AppointmentRequestFieldErrors {
  const errors: AppointmentRequestFieldErrors = {}
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'

  const phoneDigits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.'
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Enter a phone number with at least 10 digits.'
  }

  if (
    values.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = 'Enter a valid email address.'
  }

  const age = Number(values.age)
  if (!values.age.trim()) {
    errors.age = 'Please enter your age.'
  } else if (!Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = 'Age must be a whole number between 1 and 120.'
  }

  if (!values.gender) errors.gender = 'Please select your gender.'
  if (
    !treatmentOptions.some(
      (treatment) => treatment.id === values.treatmentId,
    )
  ) {
    errors.treatmentId = 'Please choose a treatment or concern.'
  }
  if (!values.contactMethod) {
    errors.contactMethod = 'Please choose how we should contact you.'
  }
  if (values.firstVisit === null) {
    errors.firstVisit = 'Please tell us if this is your first visit.'
  }
  if (values.message.length > 300) {
    errors.message = 'Your message must be 300 characters or fewer.'
  }
  if (!values.consent) {
    errors.consent =
      'Please agree to be contacted about this appointment request.'
  }

  return errors
}

function useRequestForm(
  initialTreatmentId: string | null,
  treatmentOptions: readonly BookingTreatment[] = bookingTreatmentOptions,
) {
  const [values, setValues] = useState<AppointmentRequestFormValues>(() =>
    createInitialValues(initialTreatmentId, treatmentOptions),
  )
  const [errors, setErrors] = useState<AppointmentRequestFieldErrors>({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)

  const updateField = <K extends keyof AppointmentRequestFormValues>(
    field: K,
    value: AppointmentRequestFormValues[K],
  ) => {
    const updatedValues = { ...values, [field]: value }
    setValues(updatedValues)
    if (hasAttemptedSubmit) setErrors(validateRequest(updatedValues, treatmentOptions))
  }

  const validate = (): AppointmentRequestFields | null => {
    setHasAttemptedSubmit(true)
    const validationErrors = validateRequest(values, treatmentOptions)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return null

    const { age, gender, firstVisit, contactMethod, ...otherFields } = values
    if (!gender || firstVisit === null || !contactMethod) return null

    return {
      ...otherFields,
      age: Number(age),
      gender,
      firstVisit,
      contactMethod,
    }
  }

  const reset = () => {
    setValues(createInitialValues(initialTreatmentId, treatmentOptions))
    setErrors({})
    setHasAttemptedSubmit(false)
  }

  return { values, errors, updateField, validate, reset }
}

export default useRequestForm
