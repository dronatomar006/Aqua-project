import type { CoolingMethod } from '../../lib/cooling'
import GlassCard from '../common/GlassCard'
import ProgressBar from '../common/ProgressBar'

export default function CoolingMethodCard({ method }: { method: CoolingMethod }) {
  return (
    <GlassCard className="p-5">
      <p className="font-display font-semibold">{method.name}</p>
      <p className="mt-1.5 text-sm text-abyss-100/60 leading-relaxed">{method.description}</p>

      <div className="mt-4 space-y-2.5">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-abyss-100/55">Water impact</span>
            <span className="text-abyss-100/70">{method.waterImpact}/100</span>
          </div>
          <ProgressBar percent={method.waterImpact} height={5} colorClassName="bg-coral-400" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-abyss-100/55">Energy impact</span>
            <span className="text-abyss-100/70">{method.energyImpact}/100</span>
          </div>
          <ProgressBar percent={method.energyImpact} height={5} colorClassName="bg-amber-400" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-abyss-100/55">Cooling efficiency</span>
            <span className="text-abyss-100/70">{method.coolingEfficiency}/100</span>
          </div>
          <ProgressBar percent={method.coolingEfficiency} height={5} colorClassName="bg-aqua-500" />
        </div>
      </div>
    </GlassCard>
  )
}
