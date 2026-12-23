import { useState } from 'react'
import { AI_TRENDS } from '../lib/trends'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import EstimateBadge from '../components/common/EstimateBadge'
import TrendCard from '../components/trends/TrendCard'
import TrendGrowthChart from '../components/trends/TrendGrowthChart'
import TrendPipeline from '../components/trends/TrendPipeline'

export default function Trends() {
  const [selectedId, setSelectedId] = useState(AI_TRENDS[0].id)
  const selected = AI_TRENDS.find((t) => t.id === selectedId)!

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-10">
        <SectionHeading
          title="AI Trend Impact"
          description="Viral AI trends can multiply a small per-request footprint into a large aggregate one. These are simulated trends, shown to illustrate the pattern — not to judge any specific real trend."
        />
      </div>

      <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
        <div className="space-y-3">
          {AI_TRENDS.map((trend) => (
            <TrendCard key={trend.id} trend={trend} active={trend.id === selectedId} onSelect={() => setSelectedId(trend.id)} />
          ))}
        </div>

        <div className="space-y-6">
          <GlassCard className="p-6 lg:p-7" glow>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold">{selected.name}</h3>
                <p className="mt-1 text-sm text-abyss-100/60 max-w-lg">{selected.description}</p>
              </div>
              <EstimateBadge label="Simulated trend" />
            </div>
            <div className="mt-6">
              <TrendGrowthChart trend={selected} />
            </div>
          </GlassCard>

          <GlassCard className="p-6 lg:p-7">
            <h3 className="font-display text-lg font-medium mb-4">From trend to water demand</h3>
            <TrendPipeline trend={selected} />
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
