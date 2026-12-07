import type { AppointmentRequestStatus } from '../../types/appointmentRequest'

interface StatusBadgeProps {
  status: AppointmentRequestStatus
}

const statusLabels: Record<AppointmentRequestStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
  'no-show': 'No-show',
}

const statusClasses: Record<AppointmentRequestStatus, string> = {
  pending: 'border-amber-200 bg-amber-50 text-amber-800',
  confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  completed: 'border-sky-200 bg-sky-50 text-sky-800',
  cancelled: 'border-red-200 bg-red-50 text-red-800',
  'no-show': 'border-slate-200 bg-slate-100 text-slate-700',
}

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusLabels[status]}
    </span>
  )
}

export default StatusBadge
