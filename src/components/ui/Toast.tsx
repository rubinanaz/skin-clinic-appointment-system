import { CheckCircle2, CircleAlert, X } from 'lucide-react'
import type { ToastVariant } from '../../context/ToastContext'

interface ToastProps {
  message: string
  variant: ToastVariant
  onDismiss: () => void
}

function Toast({ message, variant, onDismiss }: ToastProps) {
  const isSuccess = variant === 'success'
  const Icon = isSuccess ? CheckCircle2 : CircleAlert

  return (
    <div className="fixed right-4 top-20 z-[120] w-[min(24rem,calc(100vw-2rem))]">
      <div
        role={isSuccess ? 'status' : 'alert'}
        aria-live={isSuccess ? 'polite' : 'assertive'}
        aria-atomic="true"
        className={`flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-xl ${
          isSuccess
            ? 'border-emerald-200 text-emerald-800'
            : 'border-red-200 text-red-800'
        }`}
      >
        <Icon aria-hidden="true" size={20} className="mt-0.5 shrink-0" />
        <p className="flex-1 text-sm font-medium leading-6">{message}</p>
        <button
          type="button"
          aria-label="Dismiss notification"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={onDismiss}
        >
          <X aria-hidden="true" size={17} />
        </button>
      </div>
    </div>
  )
}

export default Toast
