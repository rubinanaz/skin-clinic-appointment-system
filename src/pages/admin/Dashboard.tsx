import {
  CalendarCheck2,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Plus,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import RequestDrawer from '../../components/admin/RequestDrawer'
import RequestsTable from '../../components/admin/RequestsTable'
import StatCard from '../../components/admin/StatCard'
import { useAppointments } from '../../context/AppointmentsContext'
import { formatDate, isThisMonth, isToday } from '../../lib/dates'
import { getTreatmentTitle } from '../../lib/appointments'
import { parseTimeLabelToMinutes } from '../../lib/slots'
import type { AppointmentRequest } from '../../types/appointmentRequest'
import { useTreatments } from '../../context/TreatmentsContext'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function Dashboard() {
  const { requests } = useAppointments()
  const { treatments } = useTreatments()
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const today = new Date()

  const pendingRequests = requests.filter(
    (request) => request.status === 'pending',
  )
  const confirmedToday = requests
    .filter(
      (request) =>
        request.status === 'confirmed' &&
        request.confirmedDate !== undefined &&
        isToday(request.confirmedDate, today),
    )
    .sort(
      (first, second) =>
        (parseTimeLabelToMinutes(first.confirmedTime ?? '') ?? 0) -
        (parseTimeLabelToMinutes(second.confirmedTime ?? '') ?? 0),
    )
  const monthlyRequests = requests.filter((request) =>
    isThisMonth(request.createdAt, today),
  )
  const cancelledRequests = requests.filter(
    (request) => request.status === 'cancelled',
  )
  const recentRequests = useMemo(
    () =>
      [...requests]
        .sort(
          (first, second) =>
            new Date(second.createdAt).getTime() -
            new Date(first.createdAt).getTime(),
        )
        .slice(0, 5),
    [requests],
  )
  const selectedRequest = requests.find(
    (request) => request.id === selectedRequestId,
  )

  const requestsByWeekday = weekdays.map((_, dayIndex) =>
    requests.filter(
      (request) => new Date(request.createdAt).getDay() === dayIndex,
    ).length,
  )
  const maxWeekdayCount = Math.max(...requestsByWeekday, 1)

  const statCards = [
    {
      label: 'Pending Requests',
      value: pendingRequests.length,
      trend:
        pendingRequests.length === 1
          ? '1 request waiting for review'
          : `${pendingRequests.length} requests waiting for review`,
      icon: ClipboardList,
      iconClassName: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Confirmed Today',
      value: confirmedToday.length,
      trend: `${confirmedToday.length} appointments on today’s schedule`,
      icon: CalendarCheck2,
      iconClassName: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Total This Month',
      value: monthlyRequests.length,
      trend: `From ${requests.length} requests in the list`,
      icon: CalendarDays,
      iconClassName: 'bg-primary-soft text-primary-deep',
    },
    {
      label: 'Cancelled',
      value: cancelledRequests.length,
      trend: `${cancelledRequests.length} cancelled in the request list`,
      icon: XCircle,
      iconClassName: 'bg-red-50 text-red-700',
    },
  ]

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-ink">Good morning, Admin</h2>
          <p className="mt-1 text-sm text-muted">{formatDate(today)}</p>
        </div>
        <p className="text-sm text-muted">
          Here’s an overview of your clinic requests.
        </p>
      </div>

      <section
        aria-label="Appointment request statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </section>

      <nav aria-label="Dashboard quick actions" className="grid gap-3 sm:grid-cols-3">
        <Link to="/admin/appointments/new" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white hover:bg-navy">
          <Plus aria-hidden="true" size={17} />
          New Appointment
        </Link>
        <Link to="/admin/appointments?status=pending" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-primary hover:text-primary-deep">
          <ClipboardList aria-hidden="true" size={17} />
          Pending Requests
        </Link>
        <Link to="/admin/availability" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-primary hover:text-primary-deep">
          <CalendarClock aria-hidden="true" size={17} />
          Availability
        </Link>
      </nav>

      <section
        aria-labelledby="recent-requests-heading"
        className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-4 sm:px-6">
          <div>
            <h2
              id="recent-requests-heading"
              className="text-lg font-semibold text-ink"
            >
              Recent Requests
            </h2>
            <p className="mt-1 text-sm text-muted">The latest patient requests</p>
          </div>
          <Link
            to="/admin/appointments"
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-primary-deep hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View all
          </Link>
        </div>
        <RequestsTable
          requests={recentRequests}
          onView={(request: AppointmentRequest) =>
            setSelectedRequestId(request.id)
          }
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
              <CalendarClock aria-hidden="true" size={19} />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-ink">
                Today’s Schedule
              </h2>
              <p className="text-sm text-muted">{formatDate(today)}</p>
            </div>
          </div>
          {confirmedToday.length > 0 ? (
            <ul className="mt-5 divide-y divide-line">
              {confirmedToday.map((request) => (
                <li
                  key={request.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {request.fullName}
                    </p>
                    <p className="mt-1 truncate text-sm text-muted">
                      {getTreatmentTitle(request.treatmentId, treatments)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="rounded-lg bg-primary-light px-3 py-1.5 text-sm font-semibold tabular-nums text-primary-deep">
                      {request.confirmedTime ?? 'Time not set'}
                    </span>
                    <button
                      type="button"
                      aria-label={`View request ${request.referenceCode}`}
                      className="rounded-lg p-2 text-muted hover:bg-surface hover:text-primary-deep"
                      onClick={() => setSelectedRequestId(request.id)}
                    >
                      <span className="sr-only">View details</span>
                      <CalendarDays aria-hidden="true" size={17} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 flex min-h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface/50 px-5 text-center">
              <CalendarDays aria-hidden="true" size={25} className="text-muted" />
              <p className="mt-3 text-sm font-semibold text-ink">
                No appointments confirmed for today
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Confirmed appointments will appear here.
              </p>
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Requests per weekday
            </h2>
            <p className="mt-1 text-sm text-muted">
              Distribution across the sample request list
            </p>
          </div>
          <div
            role="img"
            aria-label={weekdays
              .map((weekday, index) => `${requestsByWeekday[index] ?? 0} on ${weekday}`)
              .join(', ')}
            className="mt-6 grid grid-cols-7 gap-2"
          >
            {weekdays.map((weekday, index) => {
              const count = requestsByWeekday[index] ?? 0
              const barHeight = Math.max((count / maxWeekdayCount) * 100, 4)
              return (
                <div
                  key={weekday}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-xs font-medium tabular-nums text-muted">
                    {count}
                  </span>
                  <div className="flex h-36 w-full items-end rounded-t-lg bg-surface">
                    <div
                      className="w-full rounded-t-lg bg-primary transition-all"
                      style={{ height: `${barHeight}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-muted">
                    {weekday}
                  </span>
                </div>
              )
            })}
          </div>
        </article>
      </section>

      {selectedRequest && (
        <RequestDrawer
          key={selectedRequest.id}
          request={selectedRequest}
          onClose={() => setSelectedRequestId(null)}
        />
      )}
    </div>
  )
}

export default Dashboard
