import { useState } from 'react'
import type { AppointmentRequest } from '../../types/appointmentRequest'
import { getPreferredTimeLabel, getTreatmentTitle } from '../../lib/appointments'
import { formatDate } from '../../lib/dates'
import { useTreatments } from '../../context/TreatmentsContext'
import RequestCard from './RequestCard'
import StatusBadge from './StatusBadge'
import ConfirmationPanel from './ConfirmationPanel'

interface RequestsTableProps {
  requests: AppointmentRequest[]
  onView: (request: AppointmentRequest) => void
}

function RequestsTable({ requests, onView }: RequestsTableProps) {
  const { treatments } = useTreatments()
  const [messageRequest, setMessageRequest] = useState<AppointmentRequest | null>(null)
  return (
    <>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="border-b border-line bg-surface/70 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Reference
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Patient
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Treatment
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Preferred time
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Requested on
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Status
              </th>
              <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {requests.map((request) => (
              <tr key={request.id} className="transition-colors hover:bg-surface/60">
                <td className="whitespace-nowrap px-5 py-4 font-medium text-primary-deep">
                  {request.referenceCode}
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-ink">{request.fullName}</p>
                  <p className="mt-0.5 text-xs text-muted">{request.phone}</p>
                </td>
                <td className="px-5 py-4 text-ink">
                  {getTreatmentTitle(request.treatmentId, treatments)}
                </td>
                <td className="px-5 py-4 text-muted">
                  {getPreferredTimeLabel(request.preferredTime)}
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-muted">
                  {formatDate(request.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <div className="space-y-1.5">
                    <StatusBadge status={request.status} />
                    {request.confirmationSentVia && (
                      <span className="block text-[11px] font-medium text-emerald-700">
                        Confirmation sent via {request.confirmationSentVia}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    aria-label={`View request ${request.referenceCode}`}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-primary-deep hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    onClick={() => onView(request)}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    disabled={!request.confirmedDate || !request.confirmedTime}
                    className="ml-1 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => setMessageRequest(request)}
                  >
                    Send Confirmation
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 p-3 lg:hidden">
        {requests.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            onView={onView}
          />
        ))}
      </div>
      {messageRequest && (
        <ConfirmationPanel
          request={messageRequest}
          onClose={() => setMessageRequest(null)}
        />
      )}
    </>
  )
}

export default RequestsTable
