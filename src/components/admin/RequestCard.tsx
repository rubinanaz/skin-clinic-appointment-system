import { ArrowUpRight, Phone } from 'lucide-react'
import type { AppointmentRequest } from '../../types/appointmentRequest'
import { formatDate } from '../../lib/dates'
import {
  getPreferredTimeLabel,
  getTreatmentTitle,
} from '../../lib/appointments'
import StatusBadge from './StatusBadge'
import ConfirmationPanel from './ConfirmationPanel'
import { useState } from 'react'
import { useTreatments } from '../../context/TreatmentsContext'

interface RequestCardProps {
  request: AppointmentRequest
  onView: (request: AppointmentRequest) => void
}

function RequestCard({ request, onView }: RequestCardProps) {
  const { treatments } = useTreatments()
  const [showConfirmation, setShowConfirmation] = useState(false)
  return (
    <article className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-all text-xs font-semibold text-primary-deep">
            {request.referenceCode}
          </p>
          <h3 className="mt-1 truncate text-base font-semibold text-ink">
            {request.fullName}
          </h3>
          <a
            href={`tel:${request.phone.replace(/[^\d+]/g, '')}`}
            className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary-deep"
          >
            <Phone aria-hidden="true" size={14} />
            {request.phone}
          </a>
        </div>
        <div className="space-y-1 text-right">
          <StatusBadge status={request.status} />
          {request.confirmationSentVia && (
            <span className="block text-[10px] font-medium text-emerald-700">
              Confirmation sent via {request.confirmationSentVia}
            </span>
          )}
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3">
        <div>
          <dt className="text-xs text-muted">Treatment</dt>
          <dd className="mt-0.5 text-sm font-medium text-ink">
            {getTreatmentTitle(request.treatmentId, treatments)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Preferred time</dt>
          <dd className="mt-0.5 text-sm font-medium text-ink">
            {getPreferredTimeLabel(request.preferredTime)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Requested on</dt>
          <dd className="mt-0.5 text-sm font-medium text-ink">
            {formatDate(request.createdAt)}
          </dd>
        </div>
      </dl>
      <button
        type="button"
        aria-label={`View request ${request.referenceCode}`}
        className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary-deep"
        onClick={() => onView(request)}
      >
        View request
        <ArrowUpRight aria-hidden="true" size={16} />
      </button>
      <button
        type="button"
        disabled={!request.confirmedDate || !request.confirmedTime}
        className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-xl bg-emerald-50 text-sm font-semibold text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => setShowConfirmation(true)}
      >
        Send Confirmation
      </button>
      {showConfirmation && (
        <ConfirmationPanel
          request={request}
          onClose={() => setShowConfirmation(false)}
        />
      )}
    </article>
  )
}

export default RequestCard
