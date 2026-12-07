import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import Modal from '../ui/Modal'
import Calendar from './booking/Calendar'
import TimeSlots from './booking/TimeSlots'
import { useAppointments } from '../../context/AppointmentsContext'
import { useAvailability } from '../../context/AvailabilityContext'
import { useToast } from '../../context/ToastContext'
import type {
  AppointmentRequest,
  AppointmentRequestStatus,
} from '../../types/appointmentRequest'
import {
  getPreferredDayLabel,
  getPreferredTimeLabel,
  getTreatmentTitle,
} from '../../lib/appointments'
import { formatDate, formatDateTime } from '../../lib/dates'
import {
  generateTimeSlotGroups,
  isAvailableSlot,
  isDateUnavailable,
  parseDateKey,
} from '../../lib/slots'
import ConfirmationPanel from './ConfirmationPanel'
import StatusBadge from './StatusBadge'
import { useTreatments } from '../../context/TreatmentsContext'

interface RequestDrawerProps {
  request: AppointmentRequest
  onClose: () => void
}

const statusOptions: { value: AppointmentRequestStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'completed', label: 'Completed' },
  { value: 'no-show', label: 'No-show' },
]

function RequestDrawer({ request, onClose }: RequestDrawerProps) {
  const { requests, updateStatus, updateRequest } = useAppointments()
  const availability = useAvailability()
  const { treatments } = useTreatments()
  const { showToast } = useToast()
  const dialogRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const [adminNote, setAdminNote] = useState(request.adminNote ?? '')
  const [activeModal, setActiveModal] = useState<'slot' | 'message' | 'cancel' | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [cancellationReason, setCancellationReason] = useState('')
  const activeModalRef = useRef(activeModal)

  useEffect(() => {
    activeModalRef.current = activeModal
  }, [activeModal])

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (activeModalRef.current) return
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return
      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (!firstElement || !lastElement) {
        event.preventDefault()
        dialog.focus()
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [])

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onCloseRef.current()
  }

  const handleStatusChange = (status: AppointmentRequestStatus) => {
    if (status === 'cancelled') {
      setActiveModal('cancel')
      return
    }
    if (status === 'confirmed') {
      showToast('Assign a date and time to confirm this request.', 'error')
      return
    }
    updateStatus(request.id, status)
    const label = statusOptions.find((option) => option.value === status)?.label
    showToast(`Request status updated to ${label ?? status}.`)
  }

  const handleSaveNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateRequest(request.id, { adminNote })
    showToast('Admin note saved.')
  }

  const today = new Date()
  const selectedDateObject = selectedDate ? parseDateKey(selectedDate) : null
  const timeGroups = selectedDateObject
    ? generateTimeSlotGroups(
        selectedDateObject,
        today,
        availability,
        requests,
        request.id,
      )
    : []

  const confirmSelectedSlot = () => {
    if (
      !selectedDate ||
      !selectedTime ||
      !isAvailableSlot(
        selectedDate,
        selectedTime,
        availability,
        requests,
        new Date(),
        request.id,
      )
    ) {
      showToast('That appointment slot is no longer available. Please choose another.', 'error')
      return
    }
    const wasConfirmed = request.status === 'confirmed'
    updateRequest(request.id, {
      confirmedDate: selectedDate,
      confirmedTime: selectedTime,
      status: 'confirmed',
      confirmationSentVia: undefined,
      confirmationSentAt: undefined,
    })
    showToast(wasConfirmed ? 'Appointment rescheduled.' : 'Appointment confirmed.')
    setActiveModal('message')
    setMessageKind(wasConfirmed ? 'rescheduled' : 'confirmed')
  }

  const handleCancelRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const reason = cancellationReason.trim()
    if (!reason) return
    updateRequest(request.id, {
      status: 'cancelled',
      cancellationReason: reason,
    })
    showToast('Appointment request cancelled.')
    setActiveModal(null)
  }

  const [messageKind, setMessageKind] = useState<'confirmed' | 'rescheduled' | 'cancelled'>('confirmed')

  const hasAssignedSlot = Boolean(request.confirmedDate && request.confirmedTime)

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-navy/45 backdrop-blur-sm"
      onMouseDown={handleBackdropMouseDown}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-drawer-heading"
        tabIndex={-1}
        className="ml-auto flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-white shadow-2xl"
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p className="break-all text-xs font-semibold text-primary-deep">
              {request.referenceCode}
            </p>
            <h2
              id="request-drawer-heading"
              className="mt-1 truncate text-xl font-bold text-ink"
            >
              {request.fullName}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close request details"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={onClose}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="flex-1 space-y-7 px-5 py-6 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-muted">Current status</p>
              <div className="mt-1.5">
                <StatusBadge status={request.status} />
              </div>
            </div>
            <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
              Update status
              <select
                aria-label="Change request status"
                value={request.status}
                className="h-10 min-w-36 rounded-xl border border-line bg-white px-3 text-sm text-ink focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onChange={(event) => {
                  if (event.target.value === 'cancelled') {
                    setActiveModal('cancel')
                    return
                  }
                  const status = statusOptions.find(
                    (option) => option.value === event.target.value,
                  )?.value
                  if (status) handleStatusChange(status)
                }}
              >
                {statusOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <section aria-labelledby="drawer-patient-heading">
            <h3 id="drawer-patient-heading" className="text-base font-semibold text-ink">
              Patient details
            </h3>
            <dl className="mt-3 grid gap-x-6 gap-y-4 rounded-2xl border border-line bg-surface/50 p-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">Phone/WhatsApp</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  <a
                    href={`tel:${request.phone.replace(/[^\d+]/g, '')}`}
                    className="rounded hover:text-primary-deep"
                  >
                    {request.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Email</dt>
                <dd className="mt-1 break-all text-sm font-medium text-ink">
                  {request.email || 'Not provided'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Age and gender</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {request.age}, {request.gender}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">First visit</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {request.firstVisit ? 'Yes' : 'No'}
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="drawer-request-heading">
            <h3 id="drawer-request-heading" className="text-base font-semibold text-ink">
              Request details
            </h3>
            <dl className="mt-3 grid gap-x-6 gap-y-4 rounded-2xl border border-line bg-surface/50 p-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted">Treatment/Concern</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {getTreatmentTitle(request.treatmentId, treatments)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Preferred day</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {getPreferredDayLabel(request.preferredDay)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Preferred time</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {getPreferredTimeLabel(request.preferredTime)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Contact preference</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {request.contactMethod}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Contact consent</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {request.consent ? 'Agreed' : 'Not given'}
                </dd>
              </div>
              {request.confirmedDate && (
                <div>
                  <dt className="text-xs text-muted">Confirmed date and time</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {formatDate(request.confirmedDate)}
                    {request.confirmedTime ? ` at ${request.confirmedTime}` : ''}
                  </dd>
                </div>
              )}
              {request.confirmationSentVia && request.confirmationSentAt && (
                <div>
                  <dt className="text-xs text-muted">Confirmation</dt>
                  <dd className="mt-1 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    Confirmation sent via {request.confirmationSentVia}
                  </dd>
                </div>
              )}
              {request.cancellationReason && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-muted">Cancellation reason</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {request.cancellationReason}
                  </dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-ink">
                  {request.message || 'No message provided.'}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted">Request received</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {formatDateTime(request.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          <form onSubmit={handleSaveNote}>
            <label
              htmlFor="request-admin-note"
              className="text-base font-semibold text-ink"
            >
              Admin note
            </label>
            <textarea
              id="request-admin-note"
              rows={4}
              value={adminNote}
              placeholder="Add an internal note..."
              className="mt-3 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-muted focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              onChange={(event) => setAdminNote(event.target.value)}
            />
            <button
              type="submit"
              className="mt-3 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Save note
            </button>
          </form>

          <div className="grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
            <button
              type="button"
              disabled={request.status === 'cancelled' || request.status === 'completed' || request.status === 'no-show'}
              className="h-11 rounded-xl border border-line px-4 text-sm font-medium text-ink hover:border-primary hover:text-primary-deep disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => {
                setSelectedDate(request.confirmedDate ?? null)
                setSelectedTime(null)
                setActiveModal('slot')
              }}
            >
              {request.status === 'confirmed' ? 'Reschedule' : 'Assign Date & Time'}
            </button>
            <button
              type="button"
              disabled={!hasAssignedSlot}
              className="h-11 rounded-xl border border-line px-4 text-sm font-medium text-ink hover:border-primary hover:text-primary-deep disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => {
                setMessageKind(request.status === 'cancelled' ? 'cancelled' : 'confirmed')
                setActiveModal('message')
              }}
            >
              Send Confirmation
            </button>
          </div>
          {request.status !== 'cancelled' && request.status !== 'completed' && (
            <button
              type="button"
              className="mt-3 min-h-10 rounded-lg px-3 text-sm font-semibold text-danger hover:bg-red-50"
              onClick={() => setActiveModal('cancel')}
            >
              Cancel appointment
            </button>
          )}
        </div>
      </section>
      {activeModal === 'slot' && (
        <Modal
          title={request.status === 'confirmed' ? 'Reschedule appointment' : 'Assign date & time'}
          onClose={() => setActiveModal(null)}
        >
          <p className="rounded-xl bg-primary-light px-4 py-3 text-sm leading-6 text-primary-deep">
            Patient preference: {getPreferredDayLabel(request.preferredDay)} ·{' '}
            {getPreferredTimeLabel(request.preferredTime)}
          </p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <Calendar
              selectedDate={selectedDate}
              today={today}
              isDateDisabled={(dateKey) =>
                isDateUnavailable(dateKey, availability, today)
              }
              unavailableHint="Closed days, leave dates and past dates are unavailable."
              onSelect={(dateKey) => {
                setSelectedDate(dateKey)
                setSelectedTime(null)
              }}
            />
            <div>
              <h3 className="mb-3 font-semibold text-ink">
                {selectedDateObject
                  ? formatDate(selectedDateObject)
                  : 'Available times'}
              </h3>
              {selectedDateObject ? (
                <TimeSlots
                  groups={timeGroups}
                  selectedTime={selectedTime}
                  onSelect={setSelectedTime}
                />
              ) : (
                <p className="rounded-xl bg-surface px-4 py-5 text-sm text-muted">
                  Select a date to view open appointment times.
                </p>
              )}
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3 border-t border-line pt-5">
            <button
              type="button"
              className="min-h-11 rounded-xl border border-line px-4 text-sm font-medium text-ink"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selectedDate || !selectedTime}
              className="min-h-11 rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              onClick={confirmSelectedSlot}
            >
              Confirm slot
            </button>
          </div>
        </Modal>
      )}
      {activeModal === 'cancel' && (
        <Modal title="Cancel appointment" onClose={() => setActiveModal(null)}>
          <form onSubmit={handleCancelRequest}>
            <label htmlFor="request-cancellation-reason" className="text-sm font-medium text-ink">
              Reason for cancellation
            </label>
            <textarea
              id="request-cancellation-reason"
              required
              rows={4}
              value={cancellationReason}
              onChange={(event) => setCancellationReason(event.target.value)}
              className="mt-2 w-full rounded-xl border border-line px-4 py-3 text-sm text-ink outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
              placeholder="Add a brief reason..."
            />
            <p className="mt-2 text-xs leading-5 text-muted">
              Cancelling releases this appointment time for other patients.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" className="min-h-11 rounded-xl border border-line px-4 text-sm font-medium" onClick={() => setActiveModal(null)}>
                Keep appointment
              </button>
              <button type="submit" className="min-h-11 rounded-xl bg-danger px-4 text-sm font-semibold text-white">
                Confirm cancellation
              </button>
            </div>
          </form>
        </Modal>
      )}
      {activeModal === 'message' && hasAssignedSlot && (
        <ConfirmationPanel
          request={request}
          kind={messageKind}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>,
    document.body,
  )
}

export default RequestDrawer
