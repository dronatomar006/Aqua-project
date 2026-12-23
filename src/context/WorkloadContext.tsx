import { createContext, useContext, useState, type ReactNode } from 'react'
import type { WaterReceiptData } from '../types'

interface WorkloadContextValue {
  lastReceipt: WaterReceiptData | null
  setLastReceipt: (receipt: WaterReceiptData) => void
}

const WorkloadContext = createContext<WorkloadContextValue | undefined>(undefined)

export function WorkloadProvider({ children }: { children: ReactNode }) {
  const [lastReceipt, setLastReceipt] = useState<WaterReceiptData | null>(null)
  return (
    <WorkloadContext.Provider value={{ lastReceipt, setLastReceipt }}>{children}</WorkloadContext.Provider>
  )
}

export function useWorkload() {
  const ctx = useContext(WorkloadContext)
  if (!ctx) throw new Error('useWorkload must be used within a WorkloadProvider')
  return ctx
}
