import { Cpu, Droplets, Zap, Server } from 'lucide-react'
import GlassCard from '../common/GlassCard'
import AnimatedCounter from '../common/AnimatedCounter'
import EstimateBadge from '../common/EstimateBadge'

const stats = [
  {
    label: 'AI compute',
    icon: Cpu,
    value: 4.8,
    decimals: 1,
    suffix: 'M',
    caption: 'requests analyzed this month',
  },
  {
    label: 'Water impact',
    icon: Droplets,
    value: 612,
    suffix: 'K L',
    caption: 'estimated cooling water',
  },
  {
    label: 'Energy impact',
    icon: Zap,
    value: 318,
    suffix: ' MWh',
    caption: 'estimated compute energy',
  },
  {
    label: 'Data centers',
    icon: Server,
    value: 4,
    caption: 'monitored across regions',
  },
]

export default function StatsRow() {
  return (
    <section className="px-6 sm:px-10 lg:px-16 -mt-6 lg:-mt-10 pb-16">
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, icon: Icon, value, decimals, suffix, caption }) => (
          <GlassCard key={label} className="p-5 lg:p-6">
            <div className="flex items-center justify-between">
              <div className="grid place-items-center w-9 h-9 rounded-lg bg-aqua-500/10 text-aqua-400">
                <Icon size={18} strokeWidth={1.8} />
              </div>
              <EstimateBadge />
            </div>
            <div className="mt-4 font-display text-2xl lg:text-3xl font-semibold">
              <AnimatedCounter value={value} decimals={decimals} suffix={suffix} />
            </div>
            <p className="mt-1 text-sm text-abyss-100/60">{label}</p>
            <p className="text-xs text-abyss-100/40">{caption}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
