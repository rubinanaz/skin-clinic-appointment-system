export const trustPoints = [
  { label: 'Certified Dermatologist' },
  { label: 'Modern Equipment' },
  { label: 'Private & Safe' },
]

export const clinicStats = [
  { value: '5,000+', label: 'Patients' },
  { value: '12+', label: 'Years of Experience' },
  { value: '25+', label: 'Treatments' },
  { value: '98%', label: 'Patient Satisfaction' },
]

export const visitSteps = [
  {
    number: '01',
    title: 'Choose a Treatment',
    description: 'Explore our services and find the care that feels right for you.',
    iconName: 'Sparkles',
  },
  {
    number: '02',
    title: 'Book Your Slot',
    description: 'Contact our friendly team to arrange a time that suits your day.',
    iconName: 'CalendarCheck',
  },
  {
    number: '03',
    title: 'Visit the Clinic',
    description: 'Meet your dermatologist and leave with a clear, personal care plan.',
    iconName: 'MapPin',
  },
] satisfies {
  number: string
  title: string
  description: string
  iconName: 'Sparkles' | 'CalendarCheck' | 'MapPin'
}[]

export const doctorQualifications = [
  'MBBS',
  'FCPS Dermatology',
  'Member, Dermatology Association',
]

export const clinicFeatures = [
  { title: 'Experienced Doctor', iconName: 'Stethoscope' },
  { title: 'Modern Technology', iconName: 'Microscope' },
  { title: 'Personalized Plans', iconName: 'HeartHandshake' },
  { title: 'Hygienic Environment', iconName: 'ShieldCheck' },
  { title: 'Affordable Pricing', iconName: 'Wallet' },
  { title: 'Easy Appointments', iconName: 'CalendarDays' },
] satisfies {
  title: string
  iconName:
    | 'Stethoscope'
    | 'Microscope'
    | 'HeartHandshake'
    | 'ShieldCheck'
    | 'Wallet'
    | 'CalendarDays'
}[]

export interface PatientReview {
  initials: string
  name: string
  review: string
  date: string
}

export const patientReviews: PatientReview[] = [
  {
    initials: 'AM',
    name: 'Amina M.',
    review:
      'Dr. Khan listened carefully and explained every step. I felt comfortable and supported throughout my visit.',
    date: 'May 14, 2025',
  },
  {
    initials: 'JR',
    name: 'Jordan R.',
    review:
      'The clinic is welcoming, and my care plan was clear and realistic. I appreciated how thoughtful the team was.',
    date: 'April 28, 2025',
  },
  {
    initials: 'SK',
    name: 'Sara K.',
    review:
      'A calm, professional experience from start to finish. I finally feel confident about the next steps for my skin.',
    date: 'March 09, 2025',
  },
]
