import { Clock, MessageCircle, Phone } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import HowItWorks from '../components/booking/HowItWorks'
import RequestForm from '../components/booking/RequestForm'
import RequestSuccess from '../components/booking/RequestSuccess'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { siteConfig } from '../data/siteConfig'
import type { AppointmentRequest } from '../types/appointmentRequest'
import { useTreatments } from '../context/TreatmentsContext'
import type { BookingTreatment } from '../types/booking'

function Book() {
  const [searchParams] = useSearchParams()
  const { treatments } = useTreatments()
  const requestedTreatmentId = searchParams.get('treatment')
  const bookingTreatments = useMemo<BookingTreatment[]>(
    () =>
      treatments
        .filter((treatment) => treatment.visibleOnWebsite)
        .map((treatment) => ({
          id: treatment.id,
          title: treatment.title,
          duration: treatment.duration,
          feePkr: treatment.startingPricePkr,
          iconName: treatment.iconName,
        })),
    [treatments],
  )
  const initialTreatmentId = bookingTreatments.some(
    (treatment) => treatment.id === requestedTreatmentId,
  )
    ? requestedTreatmentId
    : null
  const [request, setRequest] = useState<AppointmentRequest | null>(null)
  const [formKey, setFormKey] = useState(0)
  const requestTreatment = request
    ?     bookingTreatments.find(
        (treatment) => treatment.id === request.treatmentId,
      )
    : undefined
  const whatsappNumber = siteConfig.phoneHref.replace(/\D/g, '')
  const whatsappHref = `https://wa.me/${whatsappNumber}`

  const sendAnotherRequest = () => {
    setRequest(null)
    setFormKey((previous) => previous + 1)
  }

  return (
    <>
      <PageHeader
        title="Request an Appointment"
        subtitle="Tell us what you need and our clinic team will contact you to arrange a visit."
      />

      {request && requestTreatment ? (
        <RequestSuccess
          request={request}
          treatmentTitle={requestTreatment.title}
          onSendAnother={sendAnotherRequest}
        />
      ) : (
        <section
          aria-label="Appointment request information and form"
          className="bg-white py-16 md:py-24"
        >
          <Container className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <RequestForm
              key={formKey}
              initialTreatmentId={initialTreatmentId}
              treatmentOptions={bookingTreatments}
              onSuccess={setRequest}
            />

            <aside
              aria-label="Appointment request information"
              className="space-y-5"
            >
              <HowItWorks />

              <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-semibold text-ink">
                  Clinic phone/WhatsApp
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Phone aria-hidden="true" size={17} />
                    Call {siteConfig.phone}
                  </a>
                  <a
                    href={whatsappHref}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <MessageCircle aria-hidden="true" size={17} />
                    Chat on WhatsApp
                  </a>
                </div>
              </article>

              <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                    <Clock aria-hidden="true" size={19} />
                  </span>
                  <h2 className="text-lg font-semibold text-ink">
                    Clinic timings
                  </h2>
                </div>
                <dl className="mt-4 space-y-3">
                  {siteConfig.workingHours.map(({ days, hours }) => (
                    <div
                      key={days}
                      className="flex flex-wrap justify-between gap-2 text-sm"
                    >
                      <dt className="font-medium text-ink">{days}</dt>
                      <dd className="text-muted">{hours}</dd>
                    </div>
                  ))}
                </dl>
              </article>

              <div
                role="note"
                className="rounded-2xl border border-primary/20 bg-primary-light p-5 text-sm font-medium leading-6 text-primary-deep"
              >
                Appointment time is confirmed by our team. Your preferred day
                and time are requests only.
              </div>
            </aside>
          </Container>
        </section>
      )}
    </>
  )
}

export default Book
