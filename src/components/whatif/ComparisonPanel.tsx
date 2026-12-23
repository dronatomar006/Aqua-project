import type { WhatIfImpact } from '../../lib/whatIf'
import { percentChange } from '../../lib/whatIf'
import GlassCard from '../common/GlassCard'
import ProgressBar from '../common/ProgressBar'

interface MetricDef {
  key: keyof WhatIfImpact
  label: string
  unit: string
  decimals: number
  /** Rough scale to normalize the bar width against, since units differ per metric. */
  scale: number
}

const METRICS: MetricDef[] = [
  { key: 'waterLiters', label: 'Water impact', unit: 'L', decimals: 1, scale: 400 },
  { key: 'energyKwh', label: 'Energy impact', unit: 'kWh', decimals: 2, scale: 60 },
  { key: 'coolingLoadPercent', label: 'Cooling load', unit: '%', decimals: 0, scale: 100 },
  { key: 'carbonUnits', label: 'Carbon impact (est.)', unit: 'units', decimals: 1, scale: 60 },
]

function MetricRow({ def, before, after }: { def: MetricDef; before: number; after: number }) {
  const change = percentChange(before, after)
  const improved = change > 0
  const barBefore = Math.min(100, (before / def.scale) * 100)
  const barAfter = Math.min(100, (after / def.scale) * 100)

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1.5">
        <span className="text-abyss-100/70">{def.label}</span>
        {change !== 0 && (
          <span className={`text-xs font-medium ${improved ? 'text-aqua-400' : 'text-coral-400'}`}>
            {improved ? '↓' : '↑'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="w-12 text-[11px] text-abyss-100/40">Before</span>
          <ProgressBar percent={barBefore} height={6} colorClassName="bg-abyss-100/30" />
          <span className="w-20 text-right text-xs text-abyss-100/50">
            {before.toFixed(def.decimals)} {def.unit}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-12 text-[11px] text-aqua-400">After</span>
          <ProgressBar percent={barAfter} height={6} />
          <span className="w-20 text-right text-xs text-white">
            {after.toFixed(def.decimals)} {def.unit}
          </span>
        </div>
      </div>
    </div>
  )
}

export default function ComparisonPanel({ before, after }: { before: WhatIfImpact; after: WhatIfImpact }) {
  const headlineChange = percentChange(before.waterLiters, after.waterLiters)

  return (
    <GlassCard className="p-6 lg:p-7" glow>
      <h3 className="font-display text-lg font-medium">Before vs. after</h3>
      <p className={`mt-1 text-sm ${headlineChange >= 0 ? 'text-aqua-400' : 'text-coral-400'}`}>
        {headlineChange >= 0
          ? `Potential estimated water impact reduction: ${headlineChange}%`
          : `This configuration is estimated to increase water impact by ${Math.abs(headlineChange)}%`}
      </p>

      <div className="mt-6 space-y-5">
        {METRICS.map((def) => (
          <MetricRow key={def.key} def={def} before={before[def.key]} after={after[def.key]} />
        ))}
      </div>
    </GlassCard>
  )
}
