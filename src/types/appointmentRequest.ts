export type AppointmentRequestStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'no-show'

export type AppointmentGender =
  | 'Female'
  | 'Male'
  | 'Non-binary'
  | 'Prefer not to say'

export type PreferredDay = 'any-day' | 'weekdays' | 'weekends'
export type PreferredTime = 'morning' | 'afternoon' | 'evening' | 'any-time'
export type ContactMethod = 'WhatsApp' | 'SMS' | 'Email' | 'Phone call'

export interface AppointmentRequestFields {
  fullName: string
  phone: string
  email: string
  age: number
  gender: AppointmentGender
  treatmentId: string
  preferredDay: PreferredDay | ''
  preferredTime: PreferredTime | ''
  contactMethod: ContactMethod
  firstVisit: boolean
  message: string
  consent: boolean
}

export interface AppointmentRequest extends AppointmentRequestFields {
  id: string
  referenceCode: string
  status: AppointmentRequestStatus
  createdAt: string
  confirmedDate?: string
  confirmedTime?: string
  adminNote?: string
  cancellationReason?: string
  confirmationSentVia?: 'WhatsApp' | 'SMS' | 'Email'
  confirmationSentAt?: string
}

export interface AppointmentRequestFormValues
  extends Omit<
    AppointmentRequestFields,
    'age' | 'gender' | 'firstVisit' | 'contactMethod'
  > {
  age: string
  gender: AppointmentGender | ''
  firstVisit: boolean | null
  contactMethod: ContactMethod | ''
}

export type AppointmentRequestFieldErrors = Partial<
  Record<keyof AppointmentRequestFormValues, string>
>
