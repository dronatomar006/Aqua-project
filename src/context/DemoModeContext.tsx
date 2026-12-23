import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface DemoModeContextValue {
  demoMode: boolean
  toggleDemoMode: () => void
  enableDemoMode: () => void
}

const DemoModeContext = createContext<DemoModeContextValue | undefined>(undefined)

/**
 * Global switch for "Demo Mode". When enabled, every calculator, dashboard and
 * simulator in the app should pre-fill itself with realistic simulated data so
 * the whole platform can be presented with no backend and no manual input.
 * Individual features read `demoMode` from `useDemoMode()` and seed their own
 * state accordingly — this context only tracks the on/off switch.
 */
export function DemoModeProvider({ children }: { children: ReactNode }) {
  const [demoMode, setDemoMode] = useState(false)

  const toggleDemoMode = useCallback(() => setDemoMode((v) => !v), [])
  const enableDemoMode = useCallback(() => setDemoMode(true), [])

  return (
    <DemoModeContext.Provider value={{ demoMode, toggleDemoMode, enableDemoMode }}>
      {children}
    </DemoModeContext.Provider>
  )
}

export function useDemoMode() {
  const ctx = useContext(DemoModeContext)
  if (!ctx) throw new Error('useDemoMode must be used within a DemoModeProvider')
  return ctx
}
