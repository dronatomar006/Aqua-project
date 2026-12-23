import { Droplets, RotateCcw, ListTree } from 'lucide-react'
import type { WaterReceiptData } from '../../types'
import { WORKLOAD_LABELS } from '../../lib/calculations'
import GlassCard from '../common/GlassCard'
import EstimateBadge from '../common/EstimateBadge'
import { buttonClasses } from '../common/Button'

interface WaterReceiptCardProps {
  receipt: WaterReceiptData
  onOptimizeAgain?: () => void
  onViewDetails?: () => void
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-dashed border-white/10 text-sm">
      <span className="text-abyss-100/55">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

export default function WaterReceiptCard({ receipt, onOptimizeAgain, onViewDetails }: WaterReceiptCardProps) {
  const { result, optimizationApplied, suggestion, finalWaterLiters, finalEnergyKwh, finalComputeUnits } = receipt

  return (
    <GlassCard strong className="p-0 overflow-hidden max-w-md w-full mx-auto" glow>
      <div className="px-6 pt-6 pb-5 text-center border-b border-white/10 bg-gradient-to-b from-aqua-500/10 to-transparent">
        <div className="mx-auto grid place-items-center w-11 h-11 rounded-full bg-aqua-500/15 text-aqua-400 mb-3">
          <Droplets size={20} />
        </div>
        <p className="font-display text-lg font-semibold">Water Receipt</p>
        <p className="text-xs text-abyss-100/50 mt-0.5">{new Date(receipt.createdAt).toLocaleString()}</p>
      </div>

      <div className="px-6 py-5">
        <Row label="AI task" value={WORKLOAD_LABELS[result.input.workloadType]} />
        <Row
          label="Compute intensity"
          value={`${result.input.size[0].toUpperCase()}${result.input.size.slice(1)} · ${result.input.gpuIntensity} GPU`}
        />
        <Row label="Requests" value={result.input.requests.toLocaleString()} />
        <Row
          label="Estimated water range"
          value={`${(optimizationApplied ? finalWaterLiters.low : result.waterLiters.low).toFixed(1)}–${(optimizationApplied ? finalWaterLiters.high : result.waterLiters.high).toFixed(1)} L`}
        />
        <Row label="Energy impact" value={`${finalEnergyKwh.toFixed(2)} kWh`} />
        <Row label="Final compute" value={`${Math.round(finalComputeUnits).toLocaleString()} units`} />
        <Row label="Optimization performed" value={optimizationApplied ? suggestion.headline : 'None'} />
        <Row label="Estimated compute reduction" value={optimizationApplied ? `${suggestion.computeReductionPercent}%` : '0%'} />

        <div className="mt-4 rounded-xl bg-aqua-500/10 border border-aqua-500/25 p-3.5 text-sm text-aqua-200">
          {optimizationApplied
            ? `You optimized this workload and reduced estimated compute by ${suggestion.computeReductionPercent}%.`
            : 'No optimization was applied to this workload.'}
        </div>

        <div className="mt-3 flex justify-end">
          <EstimateBadge label="All figures are simulated estimates" />
        </div>

        <div className="mt-5 flex gap-3">
          <button onClick={onOptimizeAgain} className={buttonClasses('secondary', 'flex-1')}>
            <RotateCcw size={16} /> Optimize again
          </button>
          <button onClick={onViewDetails} className={buttonClasses('ghost', 'flex-1')}>
            <ListTree size={16} /> View details
          </button>
        </div>
      </div>
    </GlassCard>
  )
}
