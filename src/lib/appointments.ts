import { bookingTreatmentOptions } from '../data/bookingOptions'
import type { Treatment } from '../types/treatment'
import type {
  PreferredDay,
  PreferredTime,
} from '../types/appointmentRequest'

const preferredDayLabels: Record<PreferredDay, string> = {
  'any-day': 'Any day',
  weekdays: 'Weekdays',
  weekends: 'Weekends',
}

const preferredTimeLabels: Record<PreferredTime, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
  'any-time': 'Any time',
}

export function getTreatmentTitle(
  treatmentId: string,
  treatments: readonly Pick<Treatment, 'id' | 'title'>[] = bookingTreatmentOptions,
): string {
  return (
    treatments.find((treatment) => treatment.id === treatmentId)
      ?.title ?? 'Unknown treatment'
  )
}

export function getPreferredDayLabel(value: PreferredDay | ''): string {
  return value ? preferredDayLabels[value] : 'No preference'
}

export function getPreferredTimeLabel(value: PreferredTime | ''): string {
  return value ? preferredTimeLabels[value] : 'No preference'
}
