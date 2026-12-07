import { treatments } from './treatments'
import type { BookingTreatment } from '../types/booking'

export const bookingTreatmentOptions: BookingTreatment[] = [
  ...treatments.map((treatment) => ({
    id: treatment.id,
    title: treatment.title,
    duration: treatment.duration,
    feePkr: treatment.startingPricePkr,
    iconName: treatment.iconName,
  })),
  {
    id: 'general-consultation',
    title: 'General Consultation',
    duration: '30 minutes',
    feePkr: 2000,
    iconName: 'Sparkles',
  },
]
