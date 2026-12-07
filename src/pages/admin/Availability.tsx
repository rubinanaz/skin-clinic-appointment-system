import { useState, type FormEvent } from 'react'
import { Trash2 } from 'lucide-react'
import {
  useAvailability,
  type SlotDuration,
  type WeekdayName,
} from '../../context/AvailabilityContext'
import { useToast } from '../../context/ToastContext'

const slotDurations: SlotDuration[] = [15, 30, 45, 60]

function Availability() {
  const { weeklyHours, leavePeriods, updateDay, addLeave, deleteLeave } =
    useAvailability()
  const { showToast } = useToast()
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [formError, setFormError] = useState('')

  const handleAddLeave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!startDate || !endDate || !reason.trim()) {
      setFormError('Choose a date range and enter a reason.')
      return
    }
    if (endDate < startDate) {
      setFormError('The end date must be on or after the start date.')
      return
    }
    addLeave({ startDate, endDate, reason: reason.trim() })
    setStartDate('')
    setEndDate('')
    setReason('')
    setFormError('')
    showToast('Days off added.')
  }

  const handleDurationChange = (day: WeekdayName, value: string) => {
    const duration = Number(value)
    if (slotDurations.includes(duration as SlotDuration)) {
      updateDay(day, { slotDuration: duration as SlotDuration })
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-ink">Availability</h2>
        <p className="mt-1 text-sm leading-6 text-muted">
          Set the clinic’s weekly appointment hours and add dates when the clinic is closed.
        </p>
      </header>

      <section
        aria-labelledby="weekly-hours-heading"
        className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
      >
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h3 id="weekly-hours-heading" className="font-semibold text-ink">
            Weekly hours
          </h3>
          <p className="mt-1 text-sm text-muted">
            Slot lengths are measured in minutes; appointments that do not fit before closing are omitted.
          </p>
        </div>
        <div className="divide-y divide-line">
          {weeklyHours.map((entry) => {
            const startId = `hours-${entry.day}-start`
            const endId = `hours-${entry.day}-end`
            const durationId = `hours-${entry.day}-duration`
            return (
              <div
                key={entry.day}
                className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(7rem,1fr)_auto_1fr_1fr_1fr] sm:items-center sm:px-6"
              >
                <h4 className="font-medium text-ink">{entry.day}</h4>
                <label className="inline-flex min-h-10 items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={entry.isOpen}
                    className="size-4 accent-primary-deep"
                    onChange={(event) =>
                      updateDay(entry.day, { isOpen: event.target.checked })
                    }
                  />
                  {entry.isOpen ? 'Open' : 'Closed'}
                </label>
                <label htmlFor={startId} className="text-xs text-muted">
                  Start
                  <input
                    id={startId}
                    type="time"
                    value={entry.startTime}
                    disabled={!entry.isOpen}
                    className="mt-1 h-10 w-full rounded-lg border border-line px-2 text-sm text-ink disabled:bg-surface disabled:text-muted"
                    onChange={(event) =>
                      updateDay(entry.day, { startTime: event.target.value })
                    }
                  />
                </label>
                <label htmlFor={endId} className="text-xs text-muted">
                  End
                  <input
                    id={endId}
                    type="time"
                    value={entry.endTime}
                    disabled={!entry.isOpen}
                    className="mt-1 h-10 w-full rounded-lg border border-line px-2 text-sm text-ink disabled:bg-surface disabled:text-muted"
                    onChange={(event) =>
                      updateDay(entry.day, { endTime: event.target.value })
                    }
                  />
                </label>
                <label htmlFor={durationId} className="text-xs text-muted">
                  Slot duration
                  <select
                    id={durationId}
                    value={entry.slotDuration}
                    disabled={!entry.isOpen}
                    className="mt-1 h-10 w-full rounded-lg border border-line bg-white px-2 text-sm text-ink disabled:bg-surface"
                    onChange={(event) =>
                      handleDurationChange(entry.day, event.target.value)
                    }
                  >
                    {slotDurations.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration} minutes
                      </option>
                    ))}
                  </select>
                </label>
                {entry.isOpen && entry.endTime <= entry.startTime && (
                  <p className="text-xs text-danger sm:col-span-5">
                    End time must be later than start time.
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="days-off-heading"
        className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6"
      >
        <div>
          <h3 id="days-off-heading" className="font-semibold text-ink">
            Days off / Leave
          </h3>
          <p className="mt-1 text-sm text-muted">
            Leave dates are inclusive. No appointment slots will be offered during this period.
          </p>
        </div>
        <form className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_auto]" onSubmit={handleAddLeave}>
          <label htmlFor="leave-start" className="text-xs font-medium text-muted">
            Start date
            <input id="leave-start" type="date" required value={startDate} className="mt-1 h-11 w-full rounded-xl border border-line px-3 text-sm text-ink" onChange={(event) => setStartDate(event.target.value)} />
          </label>
          <label htmlFor="leave-end" className="text-xs font-medium text-muted">
            End date
            <input id="leave-end" type="date" required min={startDate || undefined} value={endDate} className="mt-1 h-11 w-full rounded-xl border border-line px-3 text-sm text-ink" onChange={(event) => setEndDate(event.target.value)} />
          </label>
          <label htmlFor="leave-reason" className="text-xs font-medium text-muted">
            Reason
            <input id="leave-reason" required value={reason} placeholder="e.g. Clinic holiday" className="mt-1 h-11 w-full rounded-xl border border-line px-3 text-sm text-ink" onChange={(event) => setReason(event.target.value)} />
          </label>
          <button type="submit" className="min-h-11 self-end rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white hover:bg-navy">
            Add days off
          </button>
        </form>
        {formError && <p role="alert" className="mt-2 text-sm text-danger">{formError}</p>}
        <ul className="mt-5 divide-y divide-line">
          {leavePeriods.map((leave) => (
            <li key={leave.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  {leave.startDate === leave.endDate ? leave.startDate : `${leave.startDate} – ${leave.endDate}`}
                </p>
                <p className="mt-0.5 text-sm text-muted">{leave.reason}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete days off for ${leave.reason}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-danger hover:bg-red-50"
                onClick={() => {
                  deleteLeave(leave.id)
                  showToast('Days off removed.')
                }}
              >
                <Trash2 aria-hidden="true" size={16} />
                Delete
              </button>
            </li>
          ))}
          {leavePeriods.length === 0 && (
            <li className="py-4 text-sm text-muted">No days off or leave added.</li>
          )}
        </ul>
      </section>
    </div>
  )
}

export default Availability
