import { Award } from 'lucide-react'
import type { RoutingScore } from '../../lib/dataCenters'
import GlassCard from '../common/GlassCard'
import ProgressBar from '../common/ProgressBar'

function Stat({ label, percent, displayValue, invert = false }: { label: string; percent: number; displayValue?: string; invert?: boolean }) {
  const good = invert ? 100 - percent : percent
  const colorClass = good > 66 ? 'bg-aqua-500' : good > 40 ? 'bg-amber-400' : 'bg-coral-400'
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-abyss-100/55">{label}</span>
        <span className="text-abyss-100/70">{displayValue ?? `${Math.round(percent)}%`}</span>
      </div>
      <ProgressBar percent={good} height={6} colorClassName={colorClass} />
    </div>
  )
}

export default function DataCenterCard({
  score,
  recommended,
  onSelect,
}: {
  score: RoutingScore
  recommended: boolean
  onSelect: () => void
}) {
  const dc = score.dataCenter

  return (
    <GlassCard
      className={`p-5 cursor-pointer transition-colors ${recommended ? 'border-aqua-500/50' : ''}`}
      strong={recommended}
      glow={recommended}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display text-lg font-semibold">{dc.code}</p>
          <p className="text-sm text-abyss-100/60">{dc.name}</p>
          <p className="text-xs text-abyss-100/40">{dc.region}</p>
        </div>
        {recommended && (
          <span className="inline-flex items-center gap-1 rounded-full bg-aqua-500/15 text-aqua-400 text-xs px-2.5 py-1 shrink-0">
            <Award size={12} /> Recommended
          </span>
        )}
      </div>

      <div className="mt-4 space-y-2.5">
        <Stat label="Water stress" percent={dc.waterStress} invert />
        <Stat label="Energy availability" percent={dc.energyAvailability} />
        <Stat label="Latency" percent={score.latencyGoodness} displayValue={`${dc.latencyMs}ms`} />
        <Stat label="Capacity available" percent={dc.capacityAvailable} />
        <Stat label="Cooling efficiency" percent={dc.coolingEfficiency} />
      </div>

      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-abyss-100/45">
        <span>Overall fit for this workload</span>
        <span>{Math.round(score.score)} / 100</span>
      </div>
    </GlassCard>
  )
}
