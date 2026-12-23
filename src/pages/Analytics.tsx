import { useMemo, useState } from 'react'
import type { AnalyticsFilter } from '../lib/analytics'
import { getAnalyticsSeries, getAnalyticsSummary } from '../lib/analytics'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import SegmentedControl from '../components/common/SegmentedControl'
import SummaryStats from '../components/analytics/SummaryStats'
import UsageChart from '../components/analytics/UsageChart'
import ComputeUtilizationChart from '../components/analytics/ComputeUtilizationChart'
import WorkloadDistributionDonut from '../components/analytics/WorkloadDistributionDonut'

const FILTERS: { value: AnalyticsFilter; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

export default function Analytics() {
  const [filter, setFilter] = useState<AnalyticsFilter>('month')
  const series = useMemo(() => getAnalyticsSeries(filter), [filter])
  const summary = useMemo(() => getAnalyticsSummary(filter), [filter])

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <SectionHeading
            title="Analytics"
            description="Water, energy and compute trends across Aqua-Compute, with day, week, month and year views."
          />
        </div>
        <div className="w-full sm:w-auto sm:min-w-[280px]">
          <SegmentedControl options={FILTERS} value={filter} onChange={setFilter} />
        </div>
      </div>

      <div className="space-y-6">
        <SummaryStats summary={summary} />

        <GlassCard className="p-6 lg:p-7">
          <h3 className="font-display text-lg font-medium mb-1">Water usage &amp; energy consumption</h3>
          <p className="text-xs text-abyss-100/45 mb-4">
            {filter === 'day' ? 'By hour, today' : filter === 'week' ? 'By day, this week' : filter === 'month' ? 'By day, this month' : 'By month, this year'}
          </p>
          <UsageChart data={series} />
        </GlassCard>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
          <GlassCard className="p-6 lg:p-7">
            <h3 className="font-display text-lg font-medium mb-1">Compute utilization</h3>
            <p className="text-xs text-abyss-100/45 mb-4">Share of available compute capacity in use</p>
            <ComputeUtilizationChart data={series} />
          </GlassCard>

          <GlassCard className="p-6 lg:p-7">
            <h3 className="font-display text-lg font-medium mb-1">Workload distribution</h3>
            <p className="text-xs text-abyss-100/45 mb-4">Share of requests by workload type</p>
            <WorkloadDistributionDonut />
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
