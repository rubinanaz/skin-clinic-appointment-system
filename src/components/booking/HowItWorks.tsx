import { MessageCircle, Send, Stethoscope } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface HowItWorksStep {
  title: string
  description: string
  icon: LucideIcon
}

const steps: HowItWorksStep[] = [
  {
    title: 'Send your request',
    description: 'Tell us how to reach you and what care you are looking for.',
    icon: Send,
  },
  {
    title: "We check the doctor's availability",
    description: 'Our reception team reviews your request and clinic schedule.',
    icon: Stethoscope,
  },
  {
    title: 'You receive your date and time',
    description: 'Our team will reach you on WhatsApp, SMS or email.',
    icon: MessageCircle,
  },
]

function HowItWorks() {
  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-bold text-ink">How it works</h2>
      <ol className="mt-5 space-y-5">
        {steps.map(({ title, description, icon: Icon }, index) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
              <Icon aria-hidden="true" size={19} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">
                <span className="mr-1 text-primary-deep">{index + 1}.</span>
                {title}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

export default HowItWorks
