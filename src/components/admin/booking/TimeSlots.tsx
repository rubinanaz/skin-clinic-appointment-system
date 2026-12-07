import type { TimeSlotGroup } from '../../../lib/slots'

interface TimeSlotsProps {
  groups: TimeSlotGroup[]
  selectedTime: string | null
  onSelect: (time: string) => void
}

function TimeSlots({ groups, selectedTime, onSelect }: TimeSlotsProps) {
  const hasSlots = groups.some((group) => group.slots.length > 0)

  if (!hasSlots) {
    return (
      <p className="rounded-xl bg-surface px-4 py-5 text-sm text-muted">
        No appointment times are available for this date.
      </p>
    )
  }

  return (
    <div role="radiogroup" aria-label="Choose an appointment time" className="space-y-5">
      {groups.map(
        (group) =>
          group.slots.length > 0 && (
            <fieldset key={group.name}>
              <legend className="mb-2 text-sm font-semibold text-ink">
                {group.name}
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {group.slots.map((slot) => {
                  const isSelected = selectedTime === slot.label
                  const isDisabled = slot.status !== 'available'
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isDisabled}
                      className={`min-h-12 rounded-xl border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed ${
                        isSelected
                          ? 'border-primary-deep bg-primary-deep text-white'
                          : slot.status === 'booked'
                            ? 'border-line bg-slate-100 text-slate-400'
                            : slot.status === 'past'
                              ? 'border-line bg-slate-50 text-slate-300'
                              : 'border-line bg-white text-ink hover:border-primary hover:bg-primary-light'
                      }`}
                      onClick={() => onSelect(slot.label)}
                    >
                      <span className="block">{slot.label}</span>
                      {slot.status !== 'available' && (
                        <span className="mt-0.5 block text-[10px] font-medium">
                          {slot.status === 'booked' ? 'Booked' : 'Past'}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ),
      )}
    </div>
  )
}

export default TimeSlots
