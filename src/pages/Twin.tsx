import { useEffect, useRef, useState } from 'react'
import { computeTwinMetrics } from '../lib/digitalTwin'
import { useDemoMode } from '../context/DemoModeContext'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import Slider from '../components/common/Slider'
import TwinVisual from '../components/twin/TwinVisual'
import TwinMetricsGrid from '../components/twin/TwinMetricsGrid'

export default function Twin() {
  const [intensity, setIntensity] = useState(55)
  const { demoMode } = useDemoMode()
  const wasDemoMode = useRef(false)

  useEffect(() => {
    if (demoMode && !wasDemoMode.current) setIntensity(82)
    wasDemoMode.current = demoMode
  }, [demoMode])

  const metrics = computeTwinMetrics(intensity)

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-10">
        <SectionHeading
          title="Data center digital twin"
          description="A live, simulated view of one data center. Drag the workload intensity slider and watch GPU load, heat, cooling and water usage respond together."
        />
      </div>

      <div className="max-w-5xl space-y-6">
        <GlassCard className="p-6">
          <Slider label="Workload intensity" min={0} max={100} value={intensity} onChange={setIntensity} valueLabel={`${intensity}%`} />
        </GlassCard>

        <TwinVisual metrics={metrics} />
        <TwinMetricsGrid metrics={metrics} />
      </div>
    </div>
  )
}
