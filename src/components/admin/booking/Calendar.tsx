import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDateKey } from '../../../lib/slots'

interface CalendarProps {
  selectedDate: string | null
  today: Date
  onSelect: (date: string) => void
  isDateDisabled?: (dateKey: string) => boolean
  unavailableHint?: string
}

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function Calendar({
  selectedDate,
  today,
  onSelect,
  isDateDisabled,
  unavailableHint = 'Some dates are unavailable.',
}: CalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  )
  const firstDay = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
  )
  const daysInMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth() + 1,
    0,
  ).getDate()
  const maxDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 60,
  )
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstDay.getDay() }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, index) =>
        new Date(
          visibleMonth.getFullYear(),
          visibleMonth.getMonth(),
          index + 1,
        ),
    ),
  ]
  while (cells.length % 7 !== 0) cells.push(null)
  const weeks: (Date | null)[][] = []
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7))
  }

  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(visibleMonth)
  const todayKey = formatDateKey(today)
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const nextMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth() + 1,
    1,
  )
  const monthAfterMax = new Date(maxDate.getFullYear(), maxDate.getMonth() + 1, 1)
  const previousDisabled = visibleMonth <= currentMonth
  const nextDisabled = nextMonth >= monthAfterMax

  const showMonth = (offset: number) => {
    setVisibleMonth(
      (month) => new Date(month.getFullYear(), month.getMonth() + offset, 1),
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-ink">{monthLabel}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Show previous month"
            disabled={previousDisabled}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => showMonth(-1)}
          >
            <ChevronLeft aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            aria-label="Show next month"
            disabled={nextDisabled}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => showMonth(1)}
          >
            <ChevronRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      <table className="mt-4 w-full table-fixed text-center">
        <caption className="sr-only">
          Choose a date within the next 60 days. Unavailable days are disabled.
        </caption>
        <thead>
          <tr>
            {weekdays.map((day) => (
              <th
                key={day}
                scope="col"
                className="pb-2 text-xs font-medium text-muted"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((date, dayIndex) => {
                if (!date) {
                  return <td key={`blank-${weekIndex}-${dayIndex}`} className="p-1" />
                }

                const dateKey = formatDateKey(date)
                const isPast = dateKey < todayKey
                const isTooFar = dateKey > formatDateKey(maxDate)
                const isClosed = isDateDisabled?.(dateKey) ?? false
                const isDisabled = isClosed || isPast || isTooFar
                const isSelected = selectedDate === dateKey
                const isToday = todayKey === dateKey
                const accessibleDate = new Intl.DateTimeFormat('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                }).format(date)

                return (
                  <td key={dateKey} className="p-1">
                    <button
                      type="button"
                      aria-label={`${accessibleDate}${isDisabled ? ', unavailable' : ''}`}
                      aria-pressed={isSelected}
                      disabled={isDisabled}
                      className={`mx-auto flex size-10 items-center justify-center rounded-xl text-sm font-medium transition-colors sm:size-11 ${
                        isSelected
                          ? 'bg-primary-deep text-white'
                          : isToday
                            ? 'bg-primary-soft text-primary-deep ring-1 ring-primary'
                            : isDisabled
                              ? 'cursor-not-allowed text-slate-300'
                              : 'text-ink hover:bg-primary-light'
                      }`}
                      onClick={() => onSelect(dateKey)}
                    >
                      {date.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-5 text-muted">
        Select a date from today through the next 60 days. {unavailableHint}
      </p>
    </div>
  )
}

export default Calendar
