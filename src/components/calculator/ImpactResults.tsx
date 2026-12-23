import { Cpu, Droplets, Zap } from 'lucide-react'
import type { ImpactResult } from '../../types'
import GlassCard from '../common/GlassCard'
import AnimatedCounter from '../common/AnimatedCounter'
import EstimateBadge from '../common/EstimateBadge'
import Gauge from '../common/Gauge'

const LEVEL_STYLES: Record<ImpactResult['impactLevel'], { text: string; ring: string; bg: string }> = {
  Low: { text: 'text-aqua-400', ring: 'stroke-aqua-500', bg: 'bg-aqua-500/10 border-aqua-500/30' },
  Moderate: { text: 'text-amber-400', ring: 'stroke-amber-400', bg: 'bg-amber-400/10 border-amber-400/30' },
  High: { text: 'text-coral-400', ring: 'stroke-coral-400', bg: 'bg-coral-400/10 border-coral-400/30' },
}

export default function ImpactResults({ result }: { result: ImpactResult }) {
  const level = LEVEL_STYLES[result.impactLevel]

  return (
    <GlassCard className="p-6 lg:p-8" glow>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="font-display text-xl font-semibold">Estimated impact</h3>
        <EstimateBadge label="Simulated estimate, not a measurement" />
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-2 text-abyss-100/60 text-sm">
            <Cpu size={16} className="text-aqua-400" /> Estimated compute
          </div>
          <div className="mt-2 font-display text-2xl font-semibold">
            <AnimatedCounter value={result.computeUnits} suffix=" units" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-2 text-abyss-100/60 text-sm">
            <Droplets size={16} className="text-aqua-400" /> Estimated water impact
          </div>
          <div className="mt-2 font-display text-2xl font-semibold">
            <AnimatedCounter value={result.waterLiters.mid} decimals={result.waterLiters.mid < 10 ? 2 : 1} suffix=" L" />
          </div>
          <p className="text-xs text-abyss-100/45 mt-0.5">
            Range {result.waterLiters.low.toFixed(1)}–{result.waterLiters.high.toFixed(1)} L
          </p>
        </div>

        <div className="rounded-xl border border-white/10 p-4">
          <div className="flex items-center gap-2 text-abyss-100/60 text-sm">
            <Zap size={16} className="text-aqua-400" /> Energy impact
          </div>
          <div className="mt-2 font-display text-2xl font-semibold">
            <AnimatedCounter value={result.energyKwh} decimals={result.energyKwh < 10 ? 2 : 1} suffix=" kWh" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-4 items-center">
        <div className={`rounded-xl border p-5 flex items-center justify-between ${level.bg}`}>
          <div>
            <p className="text-sm text-abyss-100/60">Impact level</p>
            <p className={`font-display text-2xl font-semibold ${level.text}`}>{result.impactLevel}</p>
          </div>
          <div className={`w-3 h-3 rounded-full ${level.text.replace('text-', 'bg-')}`} />
        </div>

        <div className="flex justify-center">
          <Gauge percent={result.confidencePercent} valueLabel={`${result.confidencePercent}%`} label="Confidence in this estimate" />
        </div>
      </div>
    </GlassCard>
  )
}
