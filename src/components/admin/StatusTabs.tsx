import type { AppointmentRequestStatus } from '../../types/appointmentRequest'

export type RequestStatusFilter = 'all' | AppointmentRequestStatus

interface StatusTabsProps {
  selected: RequestStatusFilter
  counts: Record<RequestStatusFilter, number>
  onSelect: (status: RequestStatusFilter) => void
}

const tabs: { value: RequestStatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'no-show', label: 'No-show' },
]

function StatusTabs({ selected, counts, onSelect }: StatusTabsProps) {
  return (
    <div
      role="group"
      aria-label="Filter appointments by status"
      className="flex gap-2 overflow-x-auto pb-1"
    >
      {tabs.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={selected === value}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors ${
            selected === value
              ? 'bg-primary text-white'
              : 'border border-line bg-white text-muted hover:bg-surface hover:text-ink'
          }`}
          onClick={() => onSelect(value)}
        >
          {label}
          <span
            className={`rounded-full px-1.5 py-0.5 text-xs tabular-nums ${
              selected === value ? 'bg-white/20 text-white' : 'bg-surface text-muted'
            }`}
          >
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  )
}

export default StatusTabs
