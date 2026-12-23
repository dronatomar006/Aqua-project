import { PlayCircle, CheckCircle2 } from 'lucide-react'
import { useDemoMode } from '../../context/DemoModeContext'

/**
 * Global control that seeds every calculator, dashboard and simulator with
 * realistic simulated data — so the whole platform can be presented end to
 * end with no backend connected. Lives in the top bar on every page.
 */
export default function DemoModeToggle() {
  const { demoMode, toggleDemoMode } = useDemoMode()

  return (
    <button
      onClick={toggleDemoMode}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
        demoMode
          ? 'bg-aqua-500/15 border-aqua-500/40 text-aqua-400'
          : 'border-white/10 text-abyss-100/70 hover:text-white hover:border-white/20'
      }`}
    >
      {demoMode ? <CheckCircle2 size={16} /> : <PlayCircle size={16} />}
      {demoMode ? 'Demo mode on' : 'Demo mode'}
    </button>
  )
}
