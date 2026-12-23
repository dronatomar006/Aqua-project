import { useEffect, useMemo, useRef, useState } from 'react'
import type { WorkloadPriority } from '../lib/priority'
import { getHourlyConditions, getBestHour } from '../lib/scheduling'
import { useDemoMode } from '../context/DemoModeContext'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import PriorityCards from '../components/scheduling/PriorityCards'
import ConditionsChart from '../components/scheduling/ConditionsChart'
import ScheduleRecommendation from '../components/scheduling/ScheduleRecommendation'

export default function Scheduling() {
  const [priority, setPriority] = useState<WorkloadPriority>('flexible')
  const [choice, setChoice] = useState<'now' | 'later' | null>(null)
  const { demoMode } = useDemoMode()
  const wasDemoMode = useRef(false)

  useEffect(() => {
    if (demoMode && !wasDemoMode.current) {
      setPriority('flexible')
      setChoice('later')
    }
    wasDemoMode.current = demoMode
  }, [demoMode])

  const conditions = useMemo(() => getHourlyConditions(), [])
  const bestHour = useMemo(() => getBestHour(conditions), [conditions])
  const currentHour = new Date().getHours()

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-10">
        <SectionHeading
          title="Scheduling & workload priority"
          description="Not every workload needs to run the instant it's requested. Setting the right priority lets flexible work wait for a lower-impact window, while critical work always runs immediately."
        />
      </div>

      <div className="space-y-8 max-w-5xl">
        <div>
          <h2 className="font-display text-lg font-medium mb-4">Workload priority</h2>
          <PriorityCards value={priority} onChange={setPriority} />
        </div>

        <GlassCard className="p-6 lg:p-7">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-display text-lg font-medium">Today's simulated operating conditions</h3>
            <p className="text-xs text-abyss-100/45">Temperature, water stress and renewable availability, by hour</p>
          </div>
          <div className="mt-4">
            <ConditionsChart conditions={conditions} currentHour={currentHour} bestHour={bestHour.hour} />
          </div>
        </GlassCard>

        <ScheduleRecommendation
          priority={priority}
          conditions={conditions}
          currentHour={currentHour}
          bestHour={bestHour}
          choice={choice}
          onChoose={setChoice}
        />
      </div>
    </div>
  )
}
