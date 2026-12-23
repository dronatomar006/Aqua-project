import { useEffect, useMemo, useRef, useState } from 'react'
import { Route as RouteIcon } from 'lucide-react'
import type { WorkloadType } from '../types'
import type { WorkloadPriority } from '../lib/priority'
import { PRIORITY_ORDER, PRIORITY_META } from '../lib/priority'
import { scoreDataCenters, getRoutingReason } from '../lib/dataCenters'
import { WORKLOAD_LABELS } from '../lib/calculations'
import { useDemoMode } from '../context/DemoModeContext'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import SegmentedControl from '../components/common/SegmentedControl'
import WorkloadTypeSelector from '../components/calculator/WorkloadTypeSelector'
import AbstractMap from '../components/routing/AbstractMap'
import DataCenterCard from '../components/routing/DataCenterCard'

export default function Routing() {
  const [workloadType, setWorkloadType] = useState<WorkloadType>('image')
  const [urgency, setUrgency] = useState<WorkloadPriority>('normal')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { demoMode } = useDemoMode()
  const wasDemoMode = useRef(false)

  useEffect(() => {
    if (demoMode && !wasDemoMode.current) {
      setWorkloadType('training')
      setUrgency('flexible')
    }
    wasDemoMode.current = demoMode
  }, [demoMode])

  const scores = useMemo(() => scoreDataCenters(urgency), [urgency])
  const top = scores[0]
  const reason = getRoutingReason(top, urgency)

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-10">
        <SectionHeading
          title="Smart Compute Routing"
          description="Compare four simulated data centers and see which one Aqua-Compute would recommend for a given workload and urgency."
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 items-start">
        <div className="space-y-6">
          <GlassCard className="p-6" strong>
            <p className="text-sm text-abyss-100/70 mb-2.5">Workload type</p>
            <WorkloadTypeSelector value={workloadType} onChange={setWorkloadType} />

            <p className="text-sm text-abyss-100/70 mt-6 mb-2.5">Workload urgency</p>
            <SegmentedControl
              options={PRIORITY_ORDER.map((p) => ({ value: p, label: PRIORITY_META[p].label }))}
              value={urgency}
              onChange={setUrgency}
            />
          </GlassCard>

          <GlassCard className="p-6" glow>
            <div className="flex items-center gap-2 text-aqua-400 text-sm font-medium">
              <RouteIcon size={16} /> Recommended compute location
            </div>
            <p className="mt-2 font-display text-2xl font-semibold">{top.dataCenter.name}</p>
            <p className="text-sm text-abyss-100/60 mt-1">{top.dataCenter.code} · {WORKLOAD_LABELS[workloadType]} · {PRIORITY_META[urgency].label} priority</p>
            <p className="mt-3 text-sm text-abyss-100/70 leading-relaxed">{reason}</p>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <AbstractMap
            dataCenters={scores.map((s) => s.dataCenter)}
            recommendedId={top.dataCenter.id}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            {scores.map((score) => (
              <DataCenterCard
                key={score.dataCenter.id}
                score={score}
                recommended={score.dataCenter.id === top.dataCenter.id}
                onSelect={() => setSelectedId(score.dataCenter.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
