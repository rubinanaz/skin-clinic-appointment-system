import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { siteConfig } from '../data/siteConfig'

export type WeekdayName =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
export type SlotDuration = 15 | 30 | 45 | 60

export interface DayAvailability {
  day: WeekdayName
  isOpen: boolean
  startTime: string
  endTime: string
  slotDuration: SlotDuration
}

export interface LeavePeriod {
  id: string
  startDate: string
  endDate: string
  reason: string
}

export interface AvailabilityState {
  weeklyHours: DayAvailability[]
  leavePeriods: LeavePeriod[]
}

interface AvailabilityContextValue extends AvailabilityState {
  updateDay: (day: WeekdayName, changes: Partial<DayAvailability>) => void
  addLeave: (leave: Omit<LeavePeriod, 'id'>) => void
  deleteLeave: (id: string) => void
}

const weekdays: WeekdayName[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

function parseHours(hours: string): { startTime: string; endTime: string } {
  const match =
    /(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(
      hours,
    )
  if (!match) return { startTime: '09:00', endTime: '18:00' }
  const [, startHour, startMinute, startPeriod, endHour, endMinute, endPeriod] =
    match
  const to24Hour = (hour: string, period: string) => {
    const numericHour = Number(hour) % 12 + (period.toUpperCase() === 'PM' ? 12 : 0)
    return String(numericHour).padStart(2, '0')
  }
  return {
    startTime: `${to24Hour(startHour ?? '9', startPeriod ?? 'AM')}:${startMinute ?? '00'}`,
    endTime: `${to24Hour(endHour ?? '6', endPeriod ?? 'PM')}:${endMinute ?? '00'}`,
  }
}

function isDayInSchedule(schedule: string, day: WeekdayName): boolean {
  const parts = schedule
    .split(/[–-]/)
    .map((part) => part.trim())
    .filter(Boolean)
  if (parts.length === 1) return parts[0] === day
  const start = weekdays.indexOf(parts[0] as WeekdayName)
  const end = weekdays.indexOf(parts[1] as WeekdayName)
  const current = weekdays.indexOf(day)
  if (start < 0 || end < 0) return false
  return start <= end
    ? current >= start && current <= end
    : current >= start || current <= end
}

function createDefaultAvailability(): AvailabilityState {
  return {
    weeklyHours: weekdays.map((day) => {
      const schedule = siteConfig.workingHours.find((entry) =>
        isDayInSchedule(entry.days, day),
      )
      const times = parseHours(schedule?.hours ?? '9:00 AM – 6:00 PM')
      return {
        day,
        isOpen: Boolean(schedule && !/closed/i.test(schedule.hours)),
        ...times,
        slotDuration: 30,
      }
    }),
    leavePeriods: [],
  }
}

const AvailabilityContext = createContext<AvailabilityContextValue | null>(null)

export function AvailabilityProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<AvailabilityState>(createDefaultAvailability)

  const updateDay = (
    day: WeekdayName,
    changes: Partial<DayAvailability>,
  ) => {
    setState((current) => ({
      ...current,
      weeklyHours: current.weeklyHours.map((entry) =>
        entry.day === day ? { ...entry, ...changes, day } : entry,
      ),
    }))
  }

  const addLeave = (leave: Omit<LeavePeriod, 'id'>) => {
    setState((current) => ({
      ...current,
      leavePeriods: [
        ...current.leavePeriods,
        { ...leave, id: `leave-${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
      ],
    }))
  }

  const deleteLeave = (id: string) => {
    setState((current) => ({
      ...current,
      leavePeriods: current.leavePeriods.filter((leave) => leave.id !== id),
    }))
  }

  const value = useMemo(
    () => ({ ...state, updateDay, addLeave, deleteLeave }),
    [state],
  )

  return (
    <AvailabilityContext.Provider value={value}>
      {children}
    </AvailabilityContext.Provider>
  )
}

// Context modules export both the provider and its consuming hook.
// eslint-disable-next-line react-refresh/only-export-components
export function useAvailability(): AvailabilityContextValue {
  const context = useContext(AvailabilityContext)
  if (!context) {
    throw new Error('useAvailability must be used within an AvailabilityProvider.')
  }
  return context
}
