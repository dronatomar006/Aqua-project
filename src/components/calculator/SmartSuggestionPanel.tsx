import { Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react'
import type { ImpactResult, OptimizationSuggestion } from '../../types'
import GlassCard from '../common/GlassCard'
import { buttonClasses } from '../common/Button'
import { applyReduction } from '../../lib/calculations'

interface SmartSuggestionPanelProps {
  result: ImpactResult
  suggestion: OptimizationSuggestion
  onApply: () => void
  onContinue: () => void
}

export default function SmartSuggestionPanel({ result, suggestion, onApply, onContinue }: SmartSuggestionPanelProps) {
  if (!suggestion.applicable) {
    return (
      <GlassCard className="p-6 lg:p-7">
        <div className="flex items-start gap-3">
          <div className="grid place-items-center w-9 h-9 rounded-lg bg-aqua-500/10 text-aqua-400 shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg font-medium">{suggestion.headline}</h3>
            <p className="mt-1 text-sm text-abyss-100/60">{suggestion.optimizedDescription}</p>
          </div>
          <button onClick={onContinue} className={buttonClasses('secondary')}>
            Continue <ArrowRight size={16} />
          </button>
        </div>
      </GlassCard>
    )
  }

  const optimizedWater = applyReduction(result.waterLiters.mid, suggestion.computeReductionPercent)
  const optimizedEnergy = applyReduction(result.energyKwh, suggestion.computeReductionPercent)

  return (
    <GlassCard className="p-6 lg:p-7" glow>
      <div className="flex items-start gap-3">
        <div className="grid place-items-center w-9 h-9 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
          <Lightbulb size={18} />
        </div>
        <div>
          <h3 className="font-display text-lg font-medium">{suggestion.headline}</h3>
          <p className="mt-1 text-sm text-abyss-100/60">Smart AI Suggestions found a lighter-weight way to reach the same outcome.</p>
        </div>
      </div>

      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-abyss-100/45">Original workload</p>
          <p className="mt-1.5 text-sm">{suggestion.originalDescription}</p>
        </div>
        <div className="rounded-xl border border-aqua-500/30 bg-aqua-500/5 p-4">
          <p className="text-xs uppercase tracking-wide text-aqua-400/80">Optimized workload</p>
          <p className="mt-1.5 text-sm">{suggestion.optimizedDescription}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-white/5 py-3">
          <p className="font-display text-lg font-semibold text-aqua-400">-{suggestion.computeReductionPercent}%</p>
          <p className="text-xs text-abyss-100/50">Est. compute reduction</p>
        </div>
        <div className="rounded-lg bg-white/5 py-3">
          <p className="font-display text-lg font-semibold text-aqua-400">{optimizedWater.toFixed(1)} L</p>
          <p className="text-xs text-abyss-100/50">Optimized water est.</p>
        </div>
        <div className="rounded-lg bg-white/5 py-3">
          <p className="font-display text-lg font-semibold text-aqua-400">{optimizedEnergy.toFixed(2)} kWh</p>
          <p className="text-xs text-abyss-100/50">Optimized energy est.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={onApply} className={buttonClasses('primary')}>
          Apply optimization
        </button>
        <button onClick={onContinue} className={buttonClasses('ghost')}>
          Continue anyway
        </button>
      </div>
    </GlassCard>
  )
}
