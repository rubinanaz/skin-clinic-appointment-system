export interface Faq {
  id: string
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    id: 'booking',
    question: 'How do I book an appointment?',
    answer:
      'Choose the Book Appointment option and contact our clinic team. We will help you find a convenient time and prepare for your visit.',
  },
  {
    id: 'rescheduling',
    question: 'Can I reschedule my appointment?',
    answer:
      'Yes. Please call us as early as possible and our team will help move your appointment to another available time.',
  },
  {
    id: 'sessions',
    question: 'How many treatment sessions will I need?',
    answer:
      'The number of sessions depends on your skin concern and treatment plan. Your dermatologist will discuss a suitable schedule during your consultation.',
  },
  {
    id: 'results',
    question: 'When should I expect to see results?',
    answer:
      'Every person and treatment is different. Your dermatologist will explain a realistic timeline and what to expect at each stage.',
  },
  {
    id: 'timings',
    question: 'What are the clinic timings?',
    answer:
      'Clinic hours can vary by day. Please contact our team directly to confirm current opening hours before your visit.',
  },
]
