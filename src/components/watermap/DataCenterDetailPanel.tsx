import { Droplets, Thermometer, Zap, Snowflake, Server, Gauge as GaugeIcon } from 'lucide-react'
import type { DataCenter } from '../../lib/dataCenters'
import { getWaterStressTier, WATER_STRESS_TIER_COLOR } from '../../lib/weather'
import GlassCard from '../common/GlassCard'

function Metric({ icon: Icon, label, value }: { icon: typeof Droplets; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-white/5 px-3.5 py-2.5">
      <Icon size={16} className="text-aqua-400 shrink-0" />
      <div>
        <p className="text-[11px] text-abyss-100/50">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

export default function DataCenterDetailPanel({ dataCenter }: { dataCenter: DataCenter }) {
  const tier = getWaterStressTier(dataCenter.waterStress)
  const color = WATER_STRESS_TIER_COLOR[tier]

  return (
    <GlassCard className="p-6 lg:p-7" strong glow>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="font-display text-lg font-semibold">{dataCenter.name}</p>
          <p className="text-sm text-abyss-100/50">{dataCenter.code} · {dataCenter.region}</p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium"
          style={{ background: `${color}20`, color }}
        >
          <span className="w-2 h-2 rounded-full" style={{ background: color }} /> {tier} water stress
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Metric icon={Droplets} label="Water stress" value={`${Math.round(dataCenter.waterStress)}/100`} />
        <Metric icon={Thermometer} label="Temperature" value={`${dataCenter.temperatureC.toFixed(0)}°C`} />
        <Metric icon={Zap} label="Energy conditions" value={`${Math.round(dataCenter.energyAvailability)}/100 available`} />
        <Metric icon={Snowflake} label="Cooling efficiency" value={`${Math.round(dataCenter.coolingEfficiency)}/100`} />
        <Metric icon={Server} label="Capacity" value={`${Math.round(dataCenter.capacityAvailable)}% free`} />
        <Metric icon={GaugeIcon} label="Latency" value={`${dataCenter.latencyMs}ms`} />
      </div>
    </GlassCard>
  )
}
