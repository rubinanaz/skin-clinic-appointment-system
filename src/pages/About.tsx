import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseMedical,
  Clock,
  GraduationCap,
  Heart,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import { siteConfig } from '../data/siteConfig'

interface TimelineItem {
  period: string
  title: string
  description: string
  icon: LucideIcon
}

const experienceTimeline: TimelineItem[] = [
  {
    period: '2012',
    title: 'Medical education',
    description:
      'Completed medical training and built a strong foundation in patient-centered care.',
    icon: GraduationCap,
  },
  {
    period: '2017',
    title: 'Dermatology specialization',
    description:
      'Completed FCPS Dermatology training with a focus on evidence-informed skin care.',
    icon: BookOpen,
  },
  {
    period: '2018 – Present',
    title: 'Clinical experience',
    description:
      'Supporting patients with a broad range of medical and cosmetic dermatology concerns.',
    icon: BriefcaseMedical,
  },
  {
    period: 'Ongoing',
    title: 'Professional membership',
    description:
      'Active member of a dermatology association and committed to continuing education.',
    icon: Award,
  },
]

const clinicValues = [
  {
    title: 'Patient First',
    description:
      'We listen carefully and shape every visit around your needs, comfort, and goals.',
    icon: Heart,
  },
  {
    title: 'Evidence-Based Care',
    description:
      'Recommendations are thoughtful, clear, and grounded in current clinical practice.',
    icon: Sparkles,
  },
  {
    title: 'Privacy & Respect',
    description:
      'Your questions and personal information are treated with care and discretion.',
    icon: ShieldCheck,
  },
]

const doctorStats = [
  { value: '12+', label: 'Years Experience' },
  { value: '5,000+', label: 'Patients' },
  { value: '2,500+', label: 'Procedures' },
]

function About() {
  return (
    <>
      <PageHeader
        title="About Our Clinic"
        subtitle="Get to know the people, principles, and thoughtful care behind DermaCare."
      />

      <section aria-labelledby="doctor-profile-heading" className="bg-white py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[430px]">
            <div className="absolute inset-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-light via-sky-100 to-primary-soft">
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-16 size-64 rounded-full border-[30px] border-white/40"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-16 -left-12 size-60 rounded-full bg-primary/10 blur-2xl"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-48 items-center justify-center rounded-full bg-white/70 text-primary-deep shadow-lg sm:size-56">
                  <UserRound aria-hidden="true" size={112} strokeWidth={1.1} />
                </div>
              </div>
              <div className="absolute bottom-0 left-1/2 h-24 w-64 -translate-x-1/2 rounded-t-full bg-white/35" />
            </div>
            <div className="absolute bottom-1 left-0 rounded-2xl border border-line bg-white px-5 py-4 shadow-lg">
              <p className="font-display text-2xl font-extrabold text-primary-deep">
                12+ Years
              </p>
              <p className="mt-0.5 text-sm text-muted">of trusted experience</p>
            </div>
          </div>

          <div>
            <Badge className="mb-4">Meet your dermatologist</Badge>
            <h2 id="doctor-profile-heading" className="text-3xl font-bold md:text-4xl">
              Dr. Ayesha Khan
            </h2>
            <p className="mt-2 text-sm font-semibold text-primary-deep">
              Consultant Dermatologist
            </p>
            <p className="mt-5 text-base leading-7 text-muted">
              Dr. Khan believes that great dermatology begins with a thoughtful
              conversation. She takes time to understand each patient’s
              concerns, explain options in clear language, and agree on a plan
              that feels achievable.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              Her clinical experience spans medical and cosmetic skin care.
              Whether you are managing a long-term concern or exploring a new
              treatment, you can expect respectful guidance and care tailored
              to your skin.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {doctorStats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-line bg-surface px-3 py-4 text-center"
                >
                  <dt className="text-xs font-medium leading-5 text-muted sm:text-sm">
                    {label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-extrabold text-primary-deep sm:text-2xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="experience-heading"
        className="bg-surface py-16 md:py-24"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Badge className="mb-4">Qualifications & experience</Badge>
            <h2 id="experience-heading" className="text-3xl font-bold md:text-4xl">
              A foundation built on learning and care
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              From medical education to years of clinical practice, Dr. Khan
              continues to build her knowledge and put patients first.
            </p>
          </div>
          <ol className="relative space-y-7 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-line">
            {experienceTimeline.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.title} className="relative flex gap-4">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-surface bg-primary-soft text-primary-deep">
                    <Icon aria-hidden="true" size={17} />
                  </span>
                  <div className="pb-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-deep">
                      {item.period}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {item.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="values-heading" className="bg-white py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4">What guides us</Badge>
            <h2 id="values-heading" className="text-3xl font-bold md:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              The principles behind every conversation, recommendation, and visit.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {clinicValues.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-2xl border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="hours-heading" className="bg-surface py-16 md:py-24">
        <Container className="max-w-4xl">
          <div className="grid gap-6 rounded-3xl border border-line bg-white p-6 shadow-sm sm:grid-cols-[1fr_1.2fr] sm:p-8">
            <div>
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                <Clock aria-hidden="true" size={23} />
              </span>
              <h2 id="hours-heading" className="mt-4 text-2xl font-bold">
                Clinic Timings
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Plan a visit during our regular clinic hours. Please call ahead
                to confirm availability.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">DermaCare Clinic working hours</caption>
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Days
                    </th>
                    <th scope="col" className="py-3 font-medium">
                      Hours
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {siteConfig.workingHours.map(({ days, hours }) => (
                    <tr key={days} className="border-b border-line last:border-0">
                      <th scope="row" className="py-4 pr-4 font-medium text-ink">
                        {days}
                      </th>
                      <td className="py-4 text-muted">{hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-deep to-primary-dark px-6 py-12 text-center shadow-lg sm:px-10 md:py-14">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 size-56 rounded-full border-[28px] border-white/10"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Book Your Consultation
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-sky-50">
                Get answers to your questions and take the next step toward
                personalized skin care.
              </p>
              <Button
                to="/book"
                size="lg"
                className="mt-7 !bg-white !text-primary-deep hover:!bg-primary-light"
              >
                Book Your Consultation
                <ArrowRight aria-hidden="true" size={17} />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default About
