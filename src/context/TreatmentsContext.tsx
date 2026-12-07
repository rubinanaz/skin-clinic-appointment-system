import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { treatments as initialTreatments } from '../data/treatments'
import type { Treatment } from '../types/treatment'

interface TreatmentsContextValue {
  treatments: Treatment[]
  saveTreatment: (treatment: Treatment) => void
  deleteTreatment: (id: string) => void
}

const TreatmentsContext = createContext<TreatmentsContextValue | null>(null)

export function TreatmentsProvider({ children }: PropsWithChildren) {
  // This state is intentionally in memory; the database will persist it later.
  const [treatments, setTreatments] = useState<Treatment[]>(() => [
    ...initialTreatments,
  ])

  const saveTreatment = (treatment: Treatment) => {
    setTreatments((current) =>
      current.some((entry) => entry.id === treatment.id)
        ? current.map((entry) => (entry.id === treatment.id ? treatment : entry))
        : [treatment, ...current],
    )
  }

  const deleteTreatment = (id: string) => {
    setTreatments((current) => current.filter((entry) => entry.id !== id))
  }

  const value = useMemo(
    () => ({ treatments, saveTreatment, deleteTreatment }),
    [treatments],
  )

  return (
    <TreatmentsContext.Provider value={value}>
      {children}
    </TreatmentsContext.Provider>
  )
}

// Context modules export both the provider and its consuming hook.
// eslint-disable-next-line react-refresh/only-export-components
export function useTreatments(): TreatmentsContextValue {
  const context = useContext(TreatmentsContext)
  if (!context) {
    throw new Error('useTreatments must be used within a TreatmentsProvider.')
  }
  return context
}
