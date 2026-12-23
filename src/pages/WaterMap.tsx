import { useMemo, useState } from 'react'
import { CloudLightning, ArrowRight } from 'lucide-react'
import { getAdjustedDataCenters, WEATHER_SCENARIOS, type WeatherScenario } from '../lib/weather'
import { scoreDataCenters } from '../lib/dataCenters'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import SegmentedControl from '../components/common/SegmentedControl'
import WaterStressMap from '../components/watermap/WaterStressMap'
import DataCenterDetailPanel from '../components/watermap/DataCenterDetailPanel'

export default function WaterMap() {
  const [scenario, setScenario] = useState<WeatherScenario>('normal')
  const [selectedId, setSelectedId] = useState('dc-a')

  const dataCenters = useMemo(() => getAdjustedDataCenters(scenario), [scenario])
  const selected = dataCenters.find((dc) => dc.id === selectedId)!
  const flexibleRanking = useMemo(() => scoreDataCenters('flexible', dataCenters), [dataCenters])
  const bestAlternative = flexibleRanking[0]

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-8">
        <SectionHeading
          title="Water-stress map & weather-aware computing"
          description="See simulated water stress across data centers, and how a weather event changes conditions and routing recommendations."
        />
      </div>

      <GlassCard className="p-5 mb-8 max-w-3xl">
        <p className="text-sm text-abyss-100/70 mb-2.5">Weather scenario</p>
        <SegmentedControl
          options={Object.entries(WEATHER_SCENARIOS).map(([value, meta]) => ({ value: value as WeatherScenario, label: meta.label }))}
          value={scenario}
          onChange={setScenario}
        />
        <p className="mt-3 text-xs text-abyss-100/50">{WEATHER_SCENARIOS[scenario].description}</p>
      </GlassCard>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 items-start">
        <WaterStressMap dataCenters={dataCenters} selectedId={selectedId} onSelect={setSelectedId} />
        <DataCenterDetailPanel dataCenter={selected} />
      </div>

      {scenario !== 'normal' && (
        <GlassCard className="mt-8 p-6 lg:p-7 max-w-3xl" glow>
          <div className="flex items-center gap-2 text-amber-400 text-sm font-medium">
            <CloudLightning size={16} /> Conditions have changed
          </div>
          <p className="mt-2 text-sm text-abyss-100/70 leading-relaxed">
            Under {WEATHER_SCENARIOS[scenario].label.toLowerCase()} conditions, flexible workloads can be shifted to another
            location or time rather than running under degraded conditions where they are currently placed.
          </p>
          <div className="mt-4 flex items-center gap-3 text-sm">
            <span className="text-abyss-100/50">Best available location right now:</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-aqua-400">
              {bestAlternative.dataCenter.name} ({bestAlternative.dataCenter.code}) <ArrowRight size={14} />
            </span>
          </div>
        </GlassCard>
      )}
    </div>
  )
}
