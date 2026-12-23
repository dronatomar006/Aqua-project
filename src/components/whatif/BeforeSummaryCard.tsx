import type { WhatIfConfig } from '../../lib/whatIf'
import { DATA_CENTERS } from '../../lib/dataCenters'
import { COOLING_METHODS } from '../../lib/cooling'
import { WORKLOAD_LABELS } from '../../lib/calculations'
import { formatHour } from '../../lib/scheduling'
import GlassCard from '../common/GlassCard'

export default function BeforeSummaryCard({ config }: { config: WhatIfConfig }) {
  const dc = DATA_CENTERS.find((d) => d.id === config.dataCenterId)!
  const cooling = COOLING_METHODS.find((c) => c.id === config.coolingMethodId)!

  const rows: [string, string][] = [
    ['GPU load', `${config.gpuLoad}%`],
    ['Workload type', WORKLOAD_LABELS[config.workloadType]],
    ['Data center', `${dc.name} (${dc.code})`],
    ['Cooling method', cooling.name],
    ['Execution time', formatHour(config.executionHour)],
  ]

  return (
    <GlassCard className="p-6 lg:p-7">
      <h3 className="font-display text-lg font-medium">"Before" baseline</h3>
      <p className="mt-1 text-xs text-abyss-100/45">An unoptimized, business-as-usual configuration for comparison.</p>
      <div className="mt-4 space-y-2.5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between text-sm border-b border-dashed border-white/10 pb-2">
            <span className="text-abyss-100/55">{label}</span>
            <span className="font-medium">{value}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
