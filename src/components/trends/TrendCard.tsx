import { TrendingUp } from 'lucide-react'
import type { AiTrend } from '../../lib/trends'
import { getTrendGrowthPercent } from '../../lib/trends'
import { WORKLOAD_LABELS } from '../../lib/calculations'

export default function TrendCard({
  trend,
  active,
  onSelect,
}: {
  trend: AiTrend
  active: boolean
  onSelect: () => void
}) {
  const growth = getTrendGrowthPercent(trend)
  const latest = trend.history[trend.history.length - 1]

  return (
    <button
      onClick={onSelect}
      className={`w-full text-left rounded-xl border p-4 transition-colors ${
        active ? 'bg-aqua-500/10 border-aqua-500/40' : 'border-white/10 hover:border-white/25'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium text-sm">{trend.name}</p>
        <span className="shrink-0 inline-flex items-center gap-1 text-xs text-aqua-400">
          <TrendingUp size={13} /> +{growth}%
        </span>
      </div>
      <p className="mt-1.5 text-xs text-abyss-100/55 leading-relaxed">{trend.description}</p>
      <div className="mt-2.5 flex items-center gap-2 text-xs text-abyss-100/45">
        <span className="rounded-full bg-white/5 px-2 py-0.5">{WORKLOAD_LABELS[trend.workloadType]}</span>
        <span>{latest.toFixed(1)}M requests/day</span>
      </div>
    </button>
  )
}
