import {
  BadgeCheck,
  Check,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Container from '../ui/Container'
import useInView from '../../hooks/useInView'
import { trustPoints } from '../../data/homeContent'

function HeroSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary-light via-white to-white py-16 md:py-24">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full bg-primary/10 blur-3xl"
      />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div
          ref={ref}
          className={`home-reveal ${isInView ? 'is-visible' : ''}`}
        >
          <Badge className="mb-5">
            <Sparkles aria-hidden="true" className="mr-1.5" size={14} />
            Trusted Skin Care Clinic
          </Badge>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Healthy Skin,
            <span className="block text-primary-deep">Confident You</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Feel at home in your skin with thoughtful, dermatologist-led care.
            We make your path to healthier skin clear, personal, and comfortable.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/book" size="lg" className="!bg-primary-deep hover:!bg-navy">
              Book Appointment
            </Button>
            <Button to="/treatments" variant="outline" size="lg">
              Explore Treatments
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
            {trustPoints.map(({ label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-ink"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-primary-soft text-primary-deep">
                  <Check aria-hidden="true" size={13} strokeWidth={3} />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto h-[360px] w-full max-w-[34rem] sm:h-[410px] lg:h-[440px]"
        >
          <div className="absolute inset-x-5 bottom-5 top-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-100 via-primary-light to-sky-200 shadow-inner sm:inset-x-8">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-14 size-56 rounded-full border-[28px] border-white/40"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-10 size-64 rounded-full border-[34px] border-white/30"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex size-44 items-center justify-center rounded-[2.5rem] bg-white/70 text-primary-deep shadow-lg shadow-sky-900/10 backdrop-blur-sm sm:size-52">
                <Stethoscope aria-hidden="true" size={92} strokeWidth={1.25} />
              </div>
            </div>
            <div className="absolute bottom-8 left-1/2 h-24 w-52 -translate-x-1/2 rounded-t-full bg-white/35" />
          </div>

          <div className="absolute left-0 top-4 flex max-w-[11.5rem] items-center gap-3 rounded-2xl border border-white/80 bg-white p-3.5 shadow-lg shadow-sky-900/10 sm:left-1 sm:top-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
              <BadgeCheck aria-hidden="true" size={21} />
            </span>
            <span>
              <span className="block font-display text-sm font-bold text-ink">5,000+</span>
              <span className="block text-xs leading-5 text-muted">Patients treated</span>
            </span>
          </div>

          <div className="absolute right-0 top-[7.5rem] flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white px-3.5 py-3 shadow-lg shadow-sky-900/10 sm:right-0 sm:top-28">
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <Star aria-hidden="true" size={19} fill="currentColor" />
            </span>
            <span>
              <span className="block font-display text-sm font-bold text-ink">4.9 / 5</span>
              <span className="block text-xs leading-5 text-muted">Patient rating</span>
            </span>
          </div>

          <div className="absolute bottom-0 right-1 flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-lg shadow-sky-900/10 sm:bottom-1 sm:right-4">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-success">
              <ShieldCheck aria-hidden="true" size={21} />
            </span>
            <span>
              <span className="block font-display text-sm font-bold text-ink">12+ Years</span>
              <span className="block text-xs leading-5 text-muted">Trusted experience</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
