import { Server } from 'lucide-react'
import type { DataCenter } from '../../lib/dataCenters'

// Fixed, fictional positions on an abstract grid — not real geographic coordinates.
const POSITIONS: Record<string, { top: string; left: string }> = {
  'dc-a': { top: '28%', left: '18%' },
  'dc-b': { top: '58%', left: '30%' },
  'dc-c': { top: '16%', left: '62%' },
  'dc-d': { top: '68%', left: '78%' },
}

export default function AbstractMap({
  dataCenters,
  recommendedId,
  selectedId,
  onSelect,
}: {
  dataCenters: DataCenter[]
  recommendedId: string
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <div
      className="relative rounded-2xl border border-white/10 overflow-hidden h-64 lg:h-72"
      style={{
        backgroundImage:
          'linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        backgroundColor: '#081221',
      }}
    >
      {dataCenters.map((dc) => {
        const pos = POSITIONS[dc.id]
        const isRecommended = dc.id === recommendedId
        const isSelected = dc.id === selectedId
        return (
          <button
            key={dc.id}
            onClick={() => onSelect(dc.id)}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 group"
            style={{ top: pos.top, left: pos.left }}
          >
            {isRecommended && <span className="absolute w-10 h-10 rounded-full border border-aqua-500/40 animate-ripple" />}
            <div
              className={`grid place-items-center w-9 h-9 rounded-lg border transition-colors ${
                isRecommended
                  ? 'bg-aqua-500 border-aqua-500 text-abyss-950'
                  : isSelected
                    ? 'bg-white/10 border-aqua-500/50 text-white'
                    : 'bg-abyss-800 border-white/15 text-abyss-100/70 group-hover:border-white/30'
              }`}
            >
              <Server size={16} />
            </div>
            <span className="text-[11px] font-medium bg-abyss-900/80 px-1.5 py-0.5 rounded">{dc.code}</span>
          </button>
        )
      })}
    </div>
  )
}
