import { Droplet } from 'lucide-react'
import { COOLING_METHODS } from '../lib/cooling'
import { FRESHWATER_RECOMMENDATIONS } from '../lib/waterSources'
import SectionHeading from '../components/common/SectionHeading'
import GlassCard from '../components/common/GlassCard'
import CoolingComparisonChart from '../components/cooling/CoolingComparisonChart'
import CoolingMethodCard from '../components/cooling/CoolingMethodCard'
import WaterSourceDonut from '../components/cooling/WaterSourceDonut'

export default function Cooling() {
  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16 space-y-16">
      <div>
        <div className="max-w-3xl mb-10">
          <SectionHeading
            title="Cooling simulator"
            description="Compare four cooling approaches on water impact, energy impact, and cooling efficiency."
          />
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 items-start">
          <GlassCard className="p-6 lg:p-7">
            <CoolingComparisonChart />
          </GlassCard>
          <div className="grid sm:grid-cols-2 gap-4">
            {COOLING_METHODS.map((m) => (
              <CoolingMethodCard key={m.id} method={m} />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-14">
        <div className="max-w-3xl mb-10">
          <SectionHeading
            title="Water source dashboard"
            description="Where cooling water simulated across Aqua-Compute's data centers comes from, and how to reduce reliance on freshwater."
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <GlassCard className="p-6 lg:p-7">
            <WaterSourceDonut />
          </GlassCard>

          <GlassCard className="p-6 lg:p-7">
            <div className="flex items-center gap-2 text-aqua-400 text-sm font-medium">
              <Droplet size={16} /> Reducing freshwater dependency
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-abyss-100/70">
              {FRESHWATER_RECOMMENDATIONS.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-aqua-400">•</span> {r}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
