import { siteConfig } from '../data/siteConfig'
import type { AppointmentRequest } from '../types/appointmentRequest'
import type { Treatment } from '../types/treatment'
import { getTreatmentTitle } from './appointments'
import { parseDateKey } from './slots'

export type AppointmentMessageKind = 'confirmed' | 'rescheduled' | 'cancelled'

function readableDate(dateKey: string): string {
  const date = parseDateKey(dateKey)
  return date
    ? new Intl.DateTimeFormat('en-PK', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date)
    : dateKey
}

export function buildAppointmentMessage(
  request: AppointmentRequest,
  kind: AppointmentMessageKind = 'confirmed',
  treatments?: readonly Pick<Treatment, 'id' | 'title'>[],
): string {
  const name = request.fullName
  const treatment = getTreatmentTitle(request.treatmentId, treatments)
  const appointmentDate = request.confirmedDate
    ? readableDate(request.confirmedDate)
    : 'the agreed date'
  const appointmentTime = request.confirmedTime ?? 'the agreed time'
  const address = `${siteConfig.address.street}, ${siteConfig.address.city}`
  const phone = siteConfig.phone

  if (kind === 'cancelled') {
    return `Assalam o Alaikum ${name}, your appointment for ${treatment} on ${appointmentDate} at ${appointmentTime} has been cancelled. Please call ${phone} if you would like to book another time. Reference: ${request.referenceCode}.`
  }
  if (kind === 'rescheduled') {
    return `Assalam o Alaikum ${name}, your ${treatment} appointment at DermaCare Clinic has been rescheduled to ${appointmentDate} at ${appointmentTime}. Address: ${address}. Reference: ${request.referenceCode}. To reschedule call ${phone}.`
  }
  return `Assalam o Alaikum ${name}, your appointment at DermaCare Clinic for ${treatment} is confirmed on ${appointmentDate} at ${appointmentTime}. Address: ${address}. Reference: ${request.referenceCode}. To reschedule call ${phone}.`
}

export function buildEmailSubject(kind: AppointmentMessageKind): string {
  if (kind === 'cancelled') return 'Appointment cancellation - DermaCare Clinic'
  if (kind === 'rescheduled') return 'Appointment rescheduled - DermaCare Clinic'
  return 'Appointment confirmed - DermaCare Clinic'
}
