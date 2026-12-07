import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import EmptyState from '../../components/admin/EmptyState'
import Pagination from '../../components/admin/Pagination'
import RequestDrawer from '../../components/admin/RequestDrawer'
import RequestsTable from '../../components/admin/RequestsTable'
import StatusTabs from '../../components/admin/StatusTabs'
import type { RequestStatusFilter } from '../../components/admin/StatusTabs'
import { useAppointments } from '../../context/AppointmentsContext'
import { useTreatments } from '../../context/TreatmentsContext'

const PAGE_SIZE = 8

function Appointments() {
  const { requests } = useAppointments()
  const { treatments } = useTreatments()
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<RequestStatusFilter>(() => {
    const status = searchParams.get('status')
    return status === 'pending' || status === 'confirmed' || status === 'completed' ||
      status === 'cancelled' || status === 'no-show'
      ? status
      : 'all'
  })
  const [treatmentFilter, setTreatmentFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')
  const [page, setPage] = useState(1)
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)

  const counts = useMemo(() => {
    const result: Record<RequestStatusFilter, number> = {
      all: requests.length,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
      'no-show': 0,
    }
    requests.forEach((request) => {
      result[request.status] += 1
    })
    return result
  }, [requests])

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase()
    return requests
      .filter((request) => {
        const matchesQuery =
          !query ||
          request.fullName.toLowerCase().includes(query) ||
          request.phone.toLowerCase().includes(query) ||
          request.referenceCode.toLowerCase().includes(query)
        const matchesStatus =
          statusFilter === 'all' || request.status === statusFilter
        const matchesTreatment =
          treatmentFilter === 'all' || request.treatmentId === treatmentFilter
        return matchesQuery && matchesStatus && matchesTreatment
      })
      .sort((first, second) => {
        const difference =
          new Date(first.createdAt).getTime() -
          new Date(second.createdAt).getTime()
        return sortOrder === 'newest' ? -difference : difference
      })
  }, [requests, search, statusFilter, treatmentFilter, sortOrder])

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageRequests = filteredRequests.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )
  const selectedRequest = requests.find(
    (request) => request.id === selectedRequestId,
  )

  const resetPage = () => setPage(1)

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-ink">Appointment requests</h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Review patient requests and keep their status up to date.
            </p>
          </div>
          <Link
            to="/admin/appointments/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white hover:bg-navy"
          >
            <Plus aria-hidden="true" size={17} />
            New Appointment
          </Link>
        </div>
      </div>

      <section
        aria-label="Search and filter appointment requests"
        className="space-y-4"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-md">
            <span className="sr-only">Search name, phone, or reference</span>
            <Search
              aria-hidden="true"
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              placeholder="Search name, phone, or reference..."
              className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              onChange={(event) => {
                setSearch(event.target.value)
                resetPage()
              }}
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="relative">
              <span className="sr-only">Filter by treatment</span>
              <SlidersHorizontal
                aria-hidden="true"
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <select
                value={treatmentFilter}
                className="h-11 w-full min-w-0 appearance-none rounded-xl border border-line bg-white pl-9 pr-3 text-sm text-ink outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary sm:min-w-48"
                onChange={(event) => {
                  setTreatmentFilter(event.target.value)
                  resetPage()
                }}
              >
                <option value="all">All treatments</option>
                {treatments.map((treatment) => (
                  <option key={treatment.id} value={treatment.id}>
                    {treatment.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Sort requests</span>
              <select
                value={sortOrder}
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
                onChange={(event) => {
                  setSortOrder(
                    event.target.value === 'oldest' ? 'oldest' : 'newest',
                  )
                  resetPage()
                }}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
          </div>
        </div>

        <StatusTabs
          selected={statusFilter}
          counts={counts}
          onSelect={(status) => {
            setStatusFilter(status)
            resetPage()
          }}
        />
      </section>

      <section
        aria-label="Appointment request results"
        className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-4 sm:px-6">
          <h3 className="font-semibold text-ink">Requests</h3>
          <p aria-live="polite" className="text-sm text-muted">
            {filteredRequests.length}{' '}
            {filteredRequests.length === 1 ? 'request' : 'requests'}
          </p>
        </div>
        {pageRequests.length > 0 ? (
          <RequestsTable
            requests={pageRequests}
            onView={(request) => setSelectedRequestId(request.id)}
          />
        ) : (
          <div className="p-4 sm:p-6">
            <EmptyState
              title="No requests found"
              description="Try adjusting your search or filters to find appointment requests."
            />
          </div>
        )}
        {filteredRequests.length > 0 && (
          <Pagination
            page={currentPage}
            pageSize={PAGE_SIZE}
            totalItems={filteredRequests.length}
            onPageChange={setPage}
          />
        )}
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

export default Appointments
