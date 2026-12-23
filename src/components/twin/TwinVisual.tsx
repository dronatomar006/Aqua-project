import type { TwinMetrics } from '../../lib/digitalTwin'
import { temperatureColor } from '../../lib/digitalTwin'

export default function TwinVisual({ metrics }: { metrics: TwinMetrics }) {
  const heatColor = temperatureColor(metrics.temperatureC)
  const rackCount = 6

  return (
    <div
      className="relative rounded-2xl border border-white/10 p-6 lg:p-8 overflow-hidden transition-colors duration-700"
      style={{
        background: `radial-gradient(120% 100% at 50% 0%, ${heatColor}22 0%, #081221 60%)`,
      }}
    >
      {/* Server racks */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {Array.from({ length: rackCount }).map((_, i) => {
          const jitter = Math.sin(i * 1.7) * 8
          const fill = Math.max(4, Math.min(100, metrics.gpuUtilization + jitter))
          return (
            <div key={i} className="relative h-28 rounded-lg border border-white/15 bg-abyss-900/70 overflow-hidden flex flex-col justify-end">
              <div
                className="w-full transition-[height] duration-700 ease-out"
                style={{ height: `${fill}%`, background: `linear-gradient(180deg, ${heatColor}cc, ${heatColor}55)` }}
              />
              <span
                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                style={{ background: heatColor, boxShadow: `0 0 6px 1px ${heatColor}` }}
              />
            </div>
          )
        })}
      </div>

      {/* Cooling pipe with animated flowing water */}
      <div className="mt-6 rounded-full h-4 overflow-hidden border border-aqua-500/25 relative">
        <div
          className="absolute inset-0 animate-flow"
          style={{
            backgroundImage:
              'repeating-linear-gradient(115deg, rgba(94,234,212,0.9) 0px, rgba(94,234,212,0.9) 10px, rgba(34,211,238,0.35) 10px, rgba(34,211,238,0.35) 20px)',
            backgroundSize: '200% 100%',
            opacity: Math.max(0.25, metrics.coolingLoadPercent / 100),
          }}
        />
      </div>
      <p className="mt-2 text-[11px] text-abyss-100/40">Cooling loop — flow intensity tracks cooling load</p>
    </div>
  )
}
