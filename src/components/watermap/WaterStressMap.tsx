import { Server } from 'lucide-react'
import type { DataCenter } from '../../lib/dataCenters'
import { getWaterStressTier, WATER_STRESS_TIER_COLOR } from '../../lib/weather'

// Fixed, fictional positions on an abstract grid — not real geographic coordinates.
const POSITIONS: Record<string, { top: string; left: string }> = {
  'dc-a': { top: '28%', left: '18%' },
  'dc-b': { top: '58%', left: '30%' },
  'dc-c': { top: '16%', left: '62%' },
  'dc-d': { top: '68%', left: '78%' },
}

export default function WaterStressMap({
  dataCenters,
  selectedId,
  onSelect,
}: {
  dataCenters: DataCenter[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <div
      className="relative rounded-2xl border border-white/10 overflow-hidden h-72 lg:h-80"
      style={{
        backgroundImage:
          'linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        backgroundColor: '#081221',
      }}
    >
      {dataCenters.map((dc) => {
        const pos = POSITIONS[dc.id]
        const tier = getWaterStressTier(dc.waterStress)
        const color = WATER_STRESS_TIER_COLOR[tier]
        const isSelected = dc.id === selectedId
        return (
          <button
            key={dc.id}
            onClick={() => onSelect(dc.id)}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 group"
            style={{ top: pos.top, left: pos.left }}
          >
            <span
              className="absolute w-10 h-10 rounded-full"
              style={{ border: `1px solid ${color}66`, animation: isSelected ? 'ripple 2.4s ease-out infinite' : undefined }}
            />
            <div
              className="grid place-items-center w-9 h-9 rounded-lg border-2 transition-transform group-hover:scale-105"
              style={{ background: `${color}25`, borderColor: color, color }}
            >
              <Server size={16} />
            </div>
            <span className="text-[11px] font-medium bg-abyss-900/80 px-1.5 py-0.5 rounded">{dc.code}</span>
          </button>
        )
      })}

      <div className="absolute bottom-3 left-3 flex items-center gap-4 text-[11px] text-abyss-100/60 bg-abyss-900/70 rounded-lg px-3 py-1.5">
        {(['Low', 'Moderate', 'High'] as const).map((tier) => (
          <span key={tier} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: WATER_STRESS_TIER_COLOR[tier] }} />
            {tier}
          </span>
        ))}
      </div>
    </div>
  )
}
