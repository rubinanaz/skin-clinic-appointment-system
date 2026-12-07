import { useState } from 'react'
import { Mail, MessageCircle, Smartphone } from 'lucide-react'
import Modal from '../ui/Modal'
import { useAppointments } from '../../context/AppointmentsContext'
import { useToast } from '../../context/ToastContext'
import { buildAppointmentMessage, buildEmailSubject } from '../../lib/messages'
import { toInternationalPakistaniNumber } from '../../lib/phone'
import type {
  AppointmentMessageKind,
} from '../../lib/messages'
import type {
  AppointmentRequest,
  ContactMethod,
} from '../../types/appointmentRequest'
import { useTreatments } from '../../context/TreatmentsContext'

interface ConfirmationPanelProps {
  request: AppointmentRequest
  kind?: AppointmentMessageKind
  onClose: () => void
}

type Channel = 'WhatsApp' | 'SMS' | 'Email'

const channels: {
  name: Channel
  icon: typeof MessageCircle
}[] = [
  { name: 'WhatsApp', icon: MessageCircle },
  { name: 'SMS', icon: Smartphone },
  { name: 'Email', icon: Mail },
]

function preferredChannel(method: ContactMethod): Channel {
  return method === 'SMS' || method === 'Email' ? method : 'WhatsApp'
}

function createChannelHref(
  channel: Channel,
  request: AppointmentRequest,
  message: string,
  kind: AppointmentMessageKind,
): string {
  const number = toInternationalPakistaniNumber(request.phone)
  if (channel === 'WhatsApp') {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  }
  if (channel === 'SMS') {
    return `sms:${number}?body=${encodeURIComponent(message)}`
  }
  return `mailto:${encodeURIComponent(request.email)}?subject=${encodeURIComponent(
    buildEmailSubject(kind),
  )}&body=${encodeURIComponent(message)}`
}

function ConfirmationPanel({
  request,
  kind = 'confirmed',
  onClose,
}: ConfirmationPanelProps) {
  const { updateRequest } = useAppointments()
  const { treatments } = useTreatments()
  const { showToast } = useToast()
  const [message, setMessage] = useState(() =>
    buildAppointmentMessage(request, kind, treatments),
  )

  const handleOpenChannel = (channel: Channel) => {
    updateRequest(request.id, {
      confirmationSentVia: channel,
      confirmationSentAt: new Date().toISOString(),
    })
    showToast(`Confirmation sent via ${channel}.`)
  }

  const subjectHref = (channel: Channel) =>
    createChannelHref(channel, request, message, kind)

  return (
    <Modal title="Send appointment message" onClose={onClose}>
      <p className="text-sm leading-6 text-muted">
        Review or edit the message before opening your preferred messaging app.
      </p>
      <label
        htmlFor="appointment-confirmation-message"
        className="mt-4 block text-sm font-medium text-ink"
      >
        Message
      </label>
      <textarea
        id="appointment-confirmation-message"
        rows={7}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 text-ink outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
      />
      <p className="mt-2 rounded-xl bg-primary-light px-3 py-2 text-xs leading-5 text-primary-deep">
        This opens WhatsApp/SMS/Email with the message ready. Press send there.
        Automatic sending will be added with the backend.
      </p>
      {request.confirmationSentVia && request.confirmationSentAt && (
        <p className="mt-3 text-xs font-medium text-emerald-700">
          Previously opened via {request.confirmationSentVia}
        </p>
      )}
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {channels.map(({ name, icon: Icon }) => {
          const isPreferred = preferredChannel(request.contactMethod) === name
          const disabled = name === 'Email' && !request.email.trim()
          return (
            <a
              key={name}
              href={disabled ? undefined : subjectHref(name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={disabled}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors ${
                disabled
                  ? 'cursor-not-allowed border-line bg-slate-50 text-muted'
                  : isPreferred
                    ? 'border-primary-deep bg-primary-deep text-white hover:bg-navy'
                    : 'border-line bg-white text-ink hover:border-primary hover:text-primary-deep'
              }`}
              onClick={(event) => {
                if (disabled) {
                  event.preventDefault()
                  return
                }
                handleOpenChannel(name)
              }}
            >
              <Icon aria-hidden="true" size={17} />
              {name}
              {isPreferred && <span className="sr-only">(preferred)</span>}
            </a>
          )
        })}
      </div>
      {!request.email.trim() && (
        <p className="mt-2 text-xs text-muted">Email is unavailable because no address was provided.</p>
      )}
    </Modal>
  )
}

export default ConfirmationPanel
