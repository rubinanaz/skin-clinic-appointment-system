import type { TreatmentIconName } from './treatment'

export type BookingStep = 1 | 2 | 3 | 4
export type BookingGender =
  | 'Female'
  | 'Male'
  | 'Non-binary'
  | 'Prefer not to say'

export interface BookingTreatment {
  id: string
  title: string
  duration: string
  feePkr: number
  iconName: TreatmentIconName
}

export interface BookingPatient {
  fullName: string
  phone: string
  email: string
  age: string
  gender: BookingGender | ''
  firstVisit: boolean | null
  notes: string
  consent: boolean
}

export interface BookingFormState {
  treatmentId: string | null
  date: string | null
  time: string | null
  patient: BookingPatient
}

export type BookingFieldErrors = Partial<
  Record<keyof BookingPatient, string>
>

export type BookingTouchedFields = Partial<
  Record<keyof BookingPatient, boolean>
>
