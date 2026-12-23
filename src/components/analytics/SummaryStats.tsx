import { TrendingDown, Gauge as GaugeIcon, Cpu, Percent } from 'lucide-react'
import type { AnalyticsSummary } from '../../lib/analytics'
import GlassCard from '../common/GlassCard'
import AnimatedCounter from '../common/AnimatedCounter'

export default function SummaryStats({ summary }: { summary: AnalyticsSummary }) {
  const tiles = [
    {
      label: 'Water saved',
      icon: TrendingDown,
      value: <AnimatedCounter value={summary.waterSavedLiters} decimals={0} suffix=" L" />,
      caption: 'Estimated, from optimization',
    },
    {
      label: 'Optimization percentage',
      icon: Percent,
      value: <AnimatedCounter value={summary.optimizationPercent} decimals={0} suffix="%" />,
      caption: 'Avg. compute reduction applied',
    },
    {
      label: 'Water Use Effectiveness',
      icon: GaugeIcon,
      value: <AnimatedCounter value={summary.avgWue} decimals={2} />,
      caption: 'Liters per kWh (lower is better)',
    },
    {
      label: 'Compute utilization',
      icon: Cpu,
      value: <AnimatedCounter value={summary.avgComputeUtilization} decimals={0} suffix="%" />,
      caption: 'Average across the period',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {tiles.map(({ label, icon: Icon, value, caption }) => (
        <GlassCard key={label} className="p-5">
          <div className="grid place-items-center w-9 h-9 rounded-lg bg-aqua-500/10 text-aqua-400 mb-3">
            <Icon size={16} />
          </div>
          <p className="font-display text-xl font-semibold">{value}</p>
          <p className="mt-1 text-sm text-abyss-100/60">{label}</p>
          <p className="text-xs text-abyss-100/35">{caption}</p>
        </GlassCard>
      ))}
    </div>
  )
}
