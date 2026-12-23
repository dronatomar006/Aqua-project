import { Cpu, Thermometer, Snowflake, Droplets, Zap, Gauge as GaugeIcon, Server } from 'lucide-react'
import type { TwinMetrics } from '../../lib/digitalTwin'
import GlassCard from '../common/GlassCard'
import ProgressBar from '../common/ProgressBar'

export default function TwinMetricsGrid({ metrics }: { metrics: TwinMetrics }) {
  const tiles = [
    { label: 'GPU utilization', icon: Cpu, value: `${metrics.gpuUtilization.toFixed(0)}%`, percent: metrics.gpuUtilization },
    { label: 'Temperature', icon: Thermometer, value: `${metrics.temperatureC.toFixed(1)}°C`, percent: (metrics.temperatureC / 55) * 100 },
    { label: 'Cooling load', icon: Snowflake, value: `${metrics.coolingLoadPercent.toFixed(0)}%`, percent: metrics.coolingLoadPercent },
    { label: 'Water usage', icon: Droplets, value: `${metrics.waterUsageLph.toFixed(1)} L/h`, percent: (metrics.waterUsageLph / 420) * 100 },
    { label: 'Energy usage', icon: Zap, value: `${metrics.energyUsageKw.toFixed(1)} kW`, percent: (metrics.energyUsageKw / 380) * 100 },
    { label: 'WUE', icon: GaugeIcon, value: metrics.wue.toFixed(2), percent: Math.min(100, metrics.wue * 60) },
    { label: 'Capacity available', icon: Server, value: `${metrics.capacityAvailable.toFixed(0)}%`, percent: metrics.capacityAvailable },
  ]

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {tiles.map(({ label, icon: Icon, value, percent }) => (
        <GlassCard key={label} className="p-4">
          <div className="flex items-center gap-2 text-abyss-100/55 text-xs">
            <Icon size={14} className="text-aqua-400" /> {label}
          </div>
          <p className="mt-2 font-display text-xl font-semibold">{value}</p>
          <div className="mt-2.5">
            <ProgressBar percent={Math.max(0, Math.min(100, percent))} height={5} />
          </div>
        </GlassCard>
      ))}
    </div>
  )
}
