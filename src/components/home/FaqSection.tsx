import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import useInView from '../../hooks/useInView'
import { faqs } from '../../data/faqs'

function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <section aria-labelledby="faq-heading" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          id="faq-heading"
          title="Frequently Asked Questions"
          subtitle="A few helpful answers before your first visit."
          badge="Good to know"
        />
        <div
          ref={ref}
          className={`home-reveal mx-auto mt-10 max-w-3xl divide-y divide-line rounded-2xl border border-line bg-white px-5 shadow-sm sm:px-7 ${
            isInView ? 'is-visible' : ''
          }`}
        >
          {faqs.map((faq) => {
            const isOpen = openId === faq.id
            const answerId = `faq-answer-${faq.id}`
            return (
              <article key={faq.id} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 rounded-lg py-5 text-left text-base font-semibold text-ink"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`shrink-0 text-muted transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      size={19}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-7 text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FaqSection
