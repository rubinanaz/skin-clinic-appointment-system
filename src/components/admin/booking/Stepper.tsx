import { Check } from 'lucide-react'
import type { BookingStep } from '../../../types/booking'

interface StepperProps {
  currentStep: BookingStep
  onStepSelect: (step: BookingStep) => void
}

const steps: { number: BookingStep; label: string }[] = [
  { number: 1, label: 'Treatment' },
  { number: 2, label: 'Date & Time' },
  { number: 3, label: 'Your Details' },
  { number: 4, label: 'Confirm' },
]

function Stepper({ currentStep, onStepSelect }: StepperProps) {
  return (
    <nav aria-label="Appointment booking progress">
      <ol className="grid grid-cols-4">
        {steps.map(({ number, label }, index) => {
          const isComplete = number < currentStep
          const isCurrent = number === currentStep
          const isReachable = number <= currentStep

          return (
            <li key={number} className="relative flex flex-col items-center">
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 top-5 h-0.5 w-full ${
                    isComplete ? 'bg-primary' : 'bg-line'
                  }`}
                />
              )}
              <button
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Step ${number}: ${label}${isCurrent ? ', current step' : ''}`}
                disabled={!isReachable}
                className={`relative z-10 flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors disabled:cursor-not-allowed ${
                  isCurrent
                    ? 'border-primary-deep bg-primary-deep text-white'
                    : isComplete
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-white text-muted'
                }`}
                onClick={() => onStepSelect(number)}
              >
                {isComplete ? <Check aria-hidden="true" size={18} /> : number}
              </button>
              <span
                className={`mt-2 text-center text-[10px] font-medium leading-4 sm:text-xs ${
                  isCurrent ? 'text-primary-deep' : 'text-muted'
                }`}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Stepper
