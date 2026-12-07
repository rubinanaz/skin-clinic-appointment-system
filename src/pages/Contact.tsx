import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import FormField from '../components/ui/FormField'
import PageHeader from '../components/ui/PageHeader'
import { siteConfig } from '../data/siteConfig'

interface ContactFormValues {
  fullName: string
  phone: string
  email: string
  subject: string
  message: string
}

type ContactFieldName = keyof ContactFormValues
type ContactFormErrors = Partial<Record<ContactFieldName, string>>

interface ContactInfoItem {
  title: string
  lines: string[]
  icon: LucideIcon
  href?: string
}

const emptyForm: ContactFormValues = {
  fullName: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
}

const subjectOptions = [
  { value: 'general', label: 'General question' },
  { value: 'appointment', label: 'Appointment request' },
  { value: 'treatment', label: 'Treatment information' },
  { value: 'other', label: 'Other' },
]

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.'

  const phoneDigits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Enter a phone number with at least 10 digits.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.subject) errors.subject = 'Please choose a subject.'
  if (values.message.trim().length < 10) {
    errors.message = 'Your message must be at least 10 characters.'
  }

  return errors
}

function Contact() {
  const [values, setValues] = useState<ContactFormValues>(emptyForm)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)

  const updateField = (field: ContactFieldName, value: string) => {
    const updatedValues = { ...values, [field]: value }
    setValues(updatedValues)
    setSuccess(false)
    if (hasSubmitted) setErrors(validateForm(updatedValues))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmitted(true)
    const validationErrors = validateForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    // Connect a backend here when contact submissions are supported.
    setSuccess(true)
    setValues(emptyForm)
    setErrors({})
    setHasSubmitted(false)
  }

  const contactItems: ContactInfoItem[] = [
    {
      title: 'Address',
      lines: [
        siteConfig.address.street,
        siteConfig.address.city,
        siteConfig.address.country,
      ],
      icon: MapPin,
    },
    {
      title: 'Phone',
      lines: [siteConfig.phone],
      icon: Phone,
      href: siteConfig.phoneHref,
    },
    {
      title: 'Email',
      lines: [siteConfig.email],
      icon: Mail,
      href: siteConfig.emailHref,
    },
    {
      title: 'Working Hours',
      lines: siteConfig.workingHours.map(
        ({ days, hours }) => `${days}: ${hours}`,
      ),
      icon: Clock,
    },
  ]

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Questions about your visit or a treatment? Our friendly team is here to help."
      />

      <section aria-label="Contact information and form" className="bg-white py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Get in touch</h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Reach out or visit us. We’ll be happy to point you in the right direction.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map(({ title, lines, icon: Icon, href }) => (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink">{title}</h3>
                    <div className="mt-1.5 space-y-1">
                      {lines.map((line, index) =>
                        href && index === 0 ? (
                          <a
                            key={line}
                            href={href}
                            className="block break-words rounded text-sm leading-6 text-muted hover:text-primary-deep"
                          >
                            {line}
                          </a>
                        ) : (
                          <p key={line} className="text-sm leading-6 text-muted">
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Fill in the form and our team will be in touch.
            </p>
            {success && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
              >
                Thank you! Your message has been received in this demo.
              </div>
            )}
            <form noValidate className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  id="fullName"
                  label="Full Name"
                  value={values.fullName}
                  error={errors.fullName}
                  autoComplete="name"
                  placeholder="Your full name"
                  onChange={(value) => updateField('fullName', value)}
                />
                <FormField
                  id="phone"
                  label="Phone"
                  type="tel"
                  value={values.phone}
                  error={errors.phone}
                  autoComplete="tel"
                  placeholder="Your phone number"
                  onChange={(value) => updateField('phone', value)}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  id="email"
                  label="Email"
                  type="email"
                  value={values.email}
                  error={errors.email}
                  autoComplete="email"
                  placeholder="you@example.com"
                  onChange={(value) => updateField('email', value)}
                />
                <FormField
                  id="subject"
                  label="Subject"
                  control="select"
                  value={values.subject}
                  error={errors.subject}
                  placeholder="Choose a subject"
                  options={subjectOptions}
                  onChange={(value) => updateField('subject', value)}
                />
              </div>
              <FormField
                id="message"
                label="Message"
                control="textarea"
                value={values.message}
                error={errors.message}
                placeholder="How can we help?"
                rows={5}
                onChange={(value) => updateField('message', value)}
              />
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
                <ArrowRight aria-hidden="true" size={17} />
              </Button>
            </form>
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-heading" className="bg-surface py-16 md:py-20">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
            <div className="flex min-h-64 flex-col items-center justify-center bg-gradient-to-br from-primary-light via-surface to-primary-soft px-6 py-12 text-center">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary-deep shadow-sm">
                <MapPin aria-hidden="true" size={27} />
              </span>
              <h2 id="map-heading" className="mt-4 text-2xl font-bold">
                Find Our Clinic
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {siteConfig.address.street}, {siteConfig.address.city}
              </p>
              <p className="mt-1 text-xs text-muted">
                Map preview coming soon
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/15 bg-primary-light p-5 sm:flex-row sm:items-center sm:px-7">
            <div>
              <h2 className="text-lg font-semibold text-ink">
                Need help right away?
              </h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                For urgent concerns, call our clinic team directly.
              </p>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-deep px-5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              <Phone aria-hidden="true" size={16} />
              Call us: {siteConfig.phone}
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Contact
