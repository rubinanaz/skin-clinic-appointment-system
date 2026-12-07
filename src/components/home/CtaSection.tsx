import { ArrowRight, Phone } from 'lucide-react'
import Button from '../ui/Button'
import Container from '../ui/Container'
import useInView from '../../hooks/useInView'
import { siteConfig } from '../../data/siteConfig'

function CtaSection() {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="cta-heading" className="bg-white py-16 md:py-24">
      <Container>
        <div
          ref={ref}
          className={`home-reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-deep to-primary px-6 py-12 text-center shadow-lg shadow-primary/15 sm:px-10 md:py-16 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 size-64 rounded-full border-[30px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-12 size-72 rounded-full border-[34px] border-white/10"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-heading" className="text-3xl font-bold text-white md:text-4xl">
              Ready for Healthier Skin?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-sky-50">
              Take the first step toward care that’s made for you. Our team is
              here to help you get started.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                to="/book"
                size="lg"
                className="!bg-white !text-primary-deep hover:!bg-primary-light"
              >
                Book Appointment
                <ArrowRight aria-hidden="true" size={17} />
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-white px-6 text-base font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-deep"
              >
                <Phone aria-hidden="true" size={17} />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default CtaSection
