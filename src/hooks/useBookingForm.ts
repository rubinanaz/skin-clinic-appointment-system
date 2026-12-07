import { useState } from 'react'
import type {
  BookingFieldErrors,
  BookingFormState,
  BookingPatient,
  BookingStep,
  BookingTouchedFields,
} from '../types/booking'
import { bookingTreatmentOptions } from '../data/bookingOptions'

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
  if (!patient.fullName.trim()) errors.fullName = 'Please enter your full name.'

  const phoneDigits = patient.phone.replace(/\D/g, '')
  if (!patient.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Enter a phone number with at least 10 digits.'
  }

  if (
    patient.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email.trim())
  ) {
    errors.email = 'Enter a valid email address.'
  }

  const age = Number(patient.age)
  if (!patient.age.trim()) {
    errors.age = 'Please enter your age.'
  } else if (!Number.isInteger(age) || age < 1 || age > 120) {
    errors.age = 'Age must be a whole number between 1 and 120.'
  }

  if (!patient.gender) errors.gender = 'Please select your gender.'
  if (patient.firstVisit === null) {
    errors.firstVisit = 'Please tell us if this is your first visit.'
  }
  if (!patient.consent) {
    errors.consent = 'Please agree to be contacted about this appointment.'
  }

  return errors
}

function getVisibleErrors(
  errors: BookingFieldErrors,
  touched: BookingTouchedFields,
): BookingFieldErrors {
  const visibleErrors: BookingFieldErrors = {}
  const fields: (keyof BookingPatient)[] = [
    'fullName',
    'phone',
    'email',
    'age',
    'gender',
    'firstVisit',
    'notes',
    'consent',
  ]
  fields.forEach((field) => {
    if (touched[field] && errors[field]) visibleErrors[field] = errors[field]
  })
  return visibleErrors
}

const nextStepMap: Record<BookingStep, BookingStep> = {
  1: 2,
  2: 3,
  3: 4,
  4: 4,
}

function useBookingForm(initialTreatmentId: string | null) {
  const validTreatmentId = bookingTreatmentOptions.some(
    (treatment) => treatment.id === initialTreatmentId,
  )
    ? initialTreatmentId
    : null
  const [form, setForm] = useState<BookingFormState>(() => ({
    treatmentId: validTreatmentId,
    date: null,
    time: null,
    patient: initialPatient,
  }))
  const [currentStep, setCurrentStep] = useState<BookingStep>(1)
  const [touchedFields, setTouchedFields] = useState<BookingTouchedFields>({})

  const isStepValid = (step: BookingStep): boolean => {
    if (step === 1) {
      return bookingTreatmentOptions.some(
        (treatment) => treatment.id === form.treatmentId,
      )
    }
    if (step === 2) return Boolean(form.date && form.time)
    if (step === 3) return Object.keys(validatePatient(form.patient)).length === 0
    return true
  }

  const errors = getVisibleErrors(validatePatient(form.patient), touchedFields)

  const setTreatment = (treatmentId: string) => {
    if (!bookingTreatmentOptions.some((treatment) => treatment.id === treatmentId)) {
      return
    }
    setForm((previous) => ({ ...previous, treatmentId }))
  }

  const setDate = (date: string) => {
    setForm((previous) => ({ ...previous, date, time: null }))
  }

  const setTime = (time: string) => {
    setForm((previous) => ({ ...previous, time }))
  }

  const updatePatientField = <K extends keyof BookingPatient>(
    field: K,
    value: BookingPatient[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      patient: { ...previous.patient, [field]: value },
    }))
  }

  const markFieldTouched = (field: keyof BookingPatient) => {
    setTouchedFields((previous) => ({ ...previous, [field]: true }))
  }

  const goToStep = (step: BookingStep) => {
    setCurrentStep((current) => (step <= current ? step : current))
  }

  const goToNextStep = () => {
    if (!isStepValid(currentStep)) return
    setCurrentStep(nextStepMap[currentStep])
  }

  const goToPreviousStep = () => {
    setCurrentStep((current) =>
      current > 1 ? ((current - 1) as BookingStep) : current,
    )
  }

  const reset = () => {
    setForm({
      treatmentId: validTreatmentId,
      date: null,
      time: null,
      patient: initialPatient,
    })
    setCurrentStep(1)
    setTouchedFields({})
  }

  return {
    form,
    currentStep,
    errors,
    isStepValid,
    setTreatment,
    setDate,
    setTime,
    updatePatientField,
    markFieldTouched,
    goToStep,
    goToNextStep,
    goToPreviousStep,
    reset,
  }
}

export default useBookingForm
