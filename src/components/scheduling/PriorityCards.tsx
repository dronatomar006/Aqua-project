import { PRIORITY_ORDER, PRIORITY_META, type WorkloadPriority } from '../../lib/priority'
import GlassCard from '../common/GlassCard'

export default function PriorityCards({
  value,
  onChange,
}: {
  value: WorkloadPriority
  onChange: (p: WorkloadPriority) => void
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {PRIORITY_ORDER.map((p) => {
        const meta = PRIORITY_META[p]
        const active = value === p
        return (
          <GlassCard
            key={p}
            className={`p-5 cursor-pointer transition-all border ${active ? meta.borderClass : ''}`}
            strong={active}
            glow={active}
            onClick={() => onChange(p)}
          >
            <div className="flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full ${meta.dotClass}`} />
              <p className={`font-display font-semibold ${meta.textClass}`}>{meta.label}</p>
            </div>
            <p className="mt-2 text-sm text-abyss-100/65 leading-relaxed">{meta.description}</p>
            <p className="mt-3 text-xs text-abyss-100/40">
              <span className="text-abyss-100/55">Examples: </span>
              {meta.examples}
            </p>
            <p className={`mt-2 text-xs rounded-lg px-2.5 py-1.5 inline-block ${meta.bgClass} ${meta.textClass}`}>
              {meta.schedulingBehavior}
            </p>
          </GlassCard>
        )
      })}
    </div>
  )
}
