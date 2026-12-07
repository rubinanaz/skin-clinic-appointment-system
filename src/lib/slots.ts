import type {
  AvailabilityState,
  DayAvailability,
  LeavePeriod,
} from '../context/AvailabilityContext'
import type { AppointmentRequest } from '../types/appointmentRequest'

export type TimeSlotStatus = 'available' | 'booked' | 'past'
export type TimeSlotGroupName = 'Morning' | 'Afternoon' | 'Evening'

export interface TimeSlot {
  label: string
  status: TimeSlotStatus
}

export interface TimeSlotGroup {
  name: TimeSlotGroupName
  slots: TimeSlot[]
}

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

export function formatDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function parseDateKey(dateKey: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

function isLeaveDate(dateKey: string, leavePeriods: readonly LeavePeriod[]) {
  return leavePeriods.some(
    (leave) => dateKey >= leave.startDate && dateKey <= leave.endDate,
  )
}

function findDayAvailability(
  date: Date,
  weeklyHours: readonly DayAvailability[],
): DayAvailability | undefined {
  const dayName = WEEKDAYS[date.getDay()]
  return weeklyHours.find((entry) => entry.day === dayName)
}

export function isDateUnavailable(
  dateKey: string,
  availability: AvailabilityState,
  now: Date,
): boolean {
  const date = parseDateKey(dateKey)
  if (!date || dateKey < formatDateKey(now)) return true
  if (isLeaveDate(dateKey, availability.leavePeriods)) return true
  return !findDayAvailability(date, availability.weeklyHours)?.isOpen
}

function toMinutes(time: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time)
  if (!match) return null
  return Number(match[1]) * 60 + Number(match[2])
}

function formatTime(minutes: number): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(2000, 0, 1, Math.floor(minutes / 60), minutes % 60))
}

export function parseTimeLabelToMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(time.trim())
  if (!match) return null
  const rawHour = Number(match[1])
  const minute = Number(match[2])
  if (rawHour < 1 || rawHour > 12 || minute > 59) return null
  return (rawHour % 12 + (match[3]?.toUpperCase() === 'PM' ? 12 : 0)) * 60 + minute
}

function getGroupName(minutes: number): TimeSlotGroupName {
  if (minutes < 12 * 60) return 'Morning'
  if (minutes < 17 * 60) return 'Afternoon'
  return 'Evening'
}

function isSlotBooked(
  dateKey: string,
  time: string,
  requests: readonly AppointmentRequest[],
  excludeRequestId?: string,
): boolean {
  return requests.some(
    (request) =>
      request.id !== excludeRequestId &&
      (request.status === 'pending' || request.status === 'confirmed') &&
      request.confirmedDate === dateKey &&
      request.confirmedTime === time,
  )
}

export function generateTimeSlotGroups(
  date: Date,
  now: Date,
  availability: AvailabilityState,
  requests: readonly AppointmentRequest[] = [],
  excludeRequestId?: string,
): TimeSlotGroup[] {
  const groups: TimeSlotGroup[] = [
    { name: 'Morning', slots: [] },
    { name: 'Afternoon', slots: [] },
    { name: 'Evening', slots: [] },
  ]
  const dateKey = formatDateKey(date)
  if (isDateUnavailable(dateKey, availability, now)) return groups

  const dailyHours = findDayAvailability(date, availability.weeklyHours)
  if (!dailyHours?.isOpen) return groups
  const opening = toMinutes(dailyHours.startTime)
  const closing = toMinutes(dailyHours.endTime)
  if (
    opening === null ||
    closing === null ||
    closing <= opening ||
    ![15, 30, 45, 60].includes(dailyHours.slotDuration)
  ) {
    return groups
  }

  const todayKey = formatDateKey(now)
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  for (
    let start = opening;
    start + dailyHours.slotDuration <= closing;
    start += dailyHours.slotDuration
  ) {
    const label = formatTime(start)
    const isPast = dateKey === todayKey && start <= currentMinutes
    const status: TimeSlotStatus = isSlotBooked(
      dateKey,
      label,
      requests,
      excludeRequestId,
    )
      ? 'booked'
      : isPast
        ? 'past'
        : 'available'
    groups.find((group) => group.name === getGroupName(start))?.slots.push({
      label,
      status,
    })
  }
  return groups
}

export function isAvailableSlot(
  dateKey: string,
  time: string,
  availability: AvailabilityState,
  requests: readonly AppointmentRequest[],
  now: Date,
  excludeRequestId?: string,
): boolean {
  const date = parseDateKey(dateKey)
  if (!date || isDateUnavailable(dateKey, availability, now)) return false
  const requestedMinutes = parseTimeLabelToMinutes(time)
  if (requestedMinutes === null) return false
  return generateTimeSlotGroups(
    date,
    now,
    availability,
    requests,
    excludeRequestId,
  ).some((group) =>
    group.slots.some(
      (slot) => slot.label === formatTime(requestedMinutes) && slot.status === 'available',
    ),
  )
}
