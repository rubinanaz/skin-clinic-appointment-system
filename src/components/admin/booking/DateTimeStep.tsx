import { useState } from 'react'
import Calendar from './Calendar'
import TimeSlots from './TimeSlots'
import { generateTimeSlotGroups, parseDateKey } from '../../../lib/slots'
import { useAvailability } from '../../../context/AvailabilityContext'
import { useAppointments } from '../../../context/AppointmentsContext'
import { isDateUnavailable } from '../../../lib/slots'

interface DateTimeStepProps {
  selectedDate: string | null
  selectedTime: string | null
  onSelectDate: (date: string) => void
  onSelectTime: (time: string) => void
}

function DateTimeStep({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: DateTimeStepProps) {
  const [today] = useState(() => new Date())
  const availability = useAvailability()
  const { requests } = useAppointments()
  const date = selectedDate ? parseDateKey(selectedDate) : null
  const groups = date
    ? generateTimeSlotGroups(date, new Date(), availability, requests)
    : []

  return (
    <section aria-labelledby="datetime-step-heading">
      <h2 id="datetime-step-heading" className="text-2xl font-bold">
        Select a date & time
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Choose an available day, then pick a time that works for you.
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Calendar
          selectedDate={selectedDate}
          today={today}
          isDateDisabled={(dateKey) =>
            isDateUnavailable(dateKey, availability, today)
          }
          unavailableHint="Closed days, leave dates and dates outside availability are disabled."
          onSelect={onSelectDate}
        />
        <div>
          <h3 className="mb-4 font-semibold text-ink">
            {date
              ? new Intl.DateTimeFormat('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                }).format(date)
              : 'Available times'}
          </h3>
          {date ? (
            <TimeSlots
              groups={groups}
              selectedTime={selectedTime}
              onSelect={onSelectTime}
            />
          ) : (
            <p className="rounded-xl bg-surface px-4 py-5 text-sm leading-6 text-muted">
              Select a date on the calendar to see available appointment times.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default DateTimeStep
