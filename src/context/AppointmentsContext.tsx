import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from 'react'
import { appointmentRequests } from '../data/appointmentRequests'
import type {
  AppointmentRequest,
  AppointmentRequestStatus,
} from '../types/appointmentRequest'

interface AppointmentsContextValue {
  requests: AppointmentRequest[]
  updateStatus: (id: string, status: AppointmentRequestStatus) => void
  updateRequest: (
    id: string,
    partial: Partial<Omit<AppointmentRequest, 'id'>>,
  ) => void
  addRequest: (request: AppointmentRequest) => void
}

const AppointmentsContext =
  createContext<AppointmentsContextValue | null>(null)

export function AppointmentsProvider({ children }: PropsWithChildren) {
  const [requests, setRequests] = useState<AppointmentRequest[]>(() => [
    ...appointmentRequests,
  ])

  // These in-memory updates will be replaced by API calls later.
  const updateStatus = (
    id: string,
    status: AppointmentRequestStatus,
  ) => {
    setRequests((current) =>
      current.map((request) => {
        if (request.id !== id) return request
        return {
          ...request,
          status,
          ...(status === 'cancelled'
            ? {}
            : { cancellationReason: undefined }),
        }
      }),
    )
  }

  const updateRequest = (
    id: string,
    partial: Partial<Omit<AppointmentRequest, 'id'>>,
  ) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, ...partial, id: request.id } : request,
      ),
    )
  }

  const addRequest = (request: AppointmentRequest) => {
    setRequests((current) =>
      current.some((existing) => existing.id === request.id)
        ? current
        : [request, ...current],
    )
  }

  return (
    <AppointmentsContext.Provider
      value={{ requests, updateStatus, updateRequest, addRequest }}
    >
      {children}
    </AppointmentsContext.Provider>
  )
}

// Context modules export both the provider and its consuming hook.
// eslint-disable-next-line react-refresh/only-export-components
export function useAppointments(): AppointmentsContextValue {
  const context = useContext(AppointmentsContext)
  if (!context) {
    throw new Error(
      'useAppointments must be used within an AppointmentsProvider.',
    )
  }
  return context
}
