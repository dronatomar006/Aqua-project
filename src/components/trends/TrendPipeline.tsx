import { ChevronRight } from 'lucide-react'
import type { AiTrend } from '../../lib/trends'
import { getTrendPipeline } from '../../lib/trends'

export default function TrendPipeline({ trend }: { trend: AiTrend }) {
  const stages = getTrendPipeline(trend)

  return (
    <div className="grid grid-cols-1 md:grid-cols-[repeat(5,1fr)] gap-2 items-stretch">
      {stages.map((stage, i) => (
        <div key={stage.label} className="flex items-center gap-2">
          <div className="flex-1 rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="text-[11px] uppercase tracking-wide text-abyss-100/45">{stage.label}</p>
            <p className="mt-1 font-display text-sm font-semibold leading-tight">{stage.value}</p>
            <p className="mt-0.5 text-[11px] text-abyss-100/45">{stage.caption}</p>
          </div>
          {i < stages.length - 1 && (
            <ChevronRight size={16} className="hidden md:block text-aqua-500/50 shrink-0" />
          )}
        </div>
      ))}
    </div>
  )
}
