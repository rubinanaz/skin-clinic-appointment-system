import { Check, Sparkles, UserRound } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Container from '../ui/Container'
import useInView from '../../hooks/useInView'
import { doctorQualifications } from '../../data/homeContent'

function DoctorSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="doctor-heading" className="bg-white py-16 md:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div
          className="relative mx-auto h-[360px] w-full max-w-md sm:h-[420px]"
        >
          <div className="absolute inset-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-light via-sky-100 to-primary-soft">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-14 size-60 rounded-full bg-white/40 blur-xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-10 size-64 rounded-full bg-primary/10 blur-2xl"
            />
            <div className="absolute inset-0 flex items-center justify-center text-primary-deep/80">
              <div className="flex size-48 items-center justify-center rounded-full bg-white/60 shadow-inner sm:size-56">
                <UserRound aria-hidden="true" size={112} strokeWidth={1.1} />
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 h-20 w-64 -translate-x-1/2 rounded-t-full bg-white/40" />
          </div>
          <div className="absolute bottom-1 left-0 rounded-2xl border border-line bg-white px-5 py-4 shadow-lg">
            <p className="font-display text-2xl font-extrabold text-primary-deep">12+ Years</p>
            <p className="mt-0.5 text-sm text-muted">of trusted experience</p>
          </div>
        </div>

        <div
          ref={ref}
          className={`home-reveal ${isInView ? 'is-visible' : ''}`}
        >
          <Badge className="mb-4">
            <Sparkles aria-hidden="true" className="mr-1.5" size={14} />
            Your skin, in good hands
          </Badge>
          <h2 id="doctor-heading" className="text-3xl font-bold md:text-4xl">
            Meet Dr. Ayesha Khan
          </h2>
          <p className="mt-5 text-base leading-7 text-muted">
            Dr. Khan believes great dermatology starts with listening. With
            experience across medical and cosmetic skin care, she creates
            thoughtful treatment plans around each patient’s needs and goals.
          </p>
          <ul className="mt-6 space-y-3">
            {doctorQualifications.map((qualification) => (
              <li
                key={qualification}
                className="flex items-center gap-3 text-sm font-medium text-ink"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-success">
                  <Check aria-hidden="true" size={15} strokeWidth={3} />
                </span>
                {qualification}
              </li>
            ))}
          </ul>
          <Button to="/about" variant="outline" className="mt-8">
            Learn More
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default DoctorSection
