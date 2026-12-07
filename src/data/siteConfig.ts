export interface SiteLink {
  label: string
  to: string
}

export interface ClinicWorkingHours {
  days: string
  hours: string
}

export const siteConfig = {
  name: 'DermaCare',
  fullName: 'DermaCare Clinic',
  description:
    'Thoughtful dermatology care, tailored to your skin and delivered with warmth.',
  phone: '+1 (555) 234-5678',
  phoneHref: 'tel:+15552345678',
  email: 'hello@dermacare.example',
  emailHref: 'mailto:hello@dermacare.example',
  address: {
    street: '120 Wellness Avenue',
    city: 'Brooklyn, NY 11201',
    country: 'United States',
  },
  workingHours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 6:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ] satisfies ClinicWorkingHours[],
  publicLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Treatments', to: '/treatments' },
    { label: 'Contact', to: '/contact' },
  ] satisfies SiteLink[],
  treatmentLinks: [
    { label: 'Medical dermatology', to: '/treatments' },
    { label: 'Acne care', to: '/treatments' },
    { label: 'Skin rejuvenation', to: '/treatments' },
  ] satisfies SiteLink[],
} as const
