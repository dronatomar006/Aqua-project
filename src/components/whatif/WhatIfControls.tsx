import type { WhatIfConfig } from '../../lib/whatIf'
import { DATA_CENTERS } from '../../lib/dataCenters'
import { COOLING_METHODS } from '../../lib/cooling'
import { formatHour } from '../../lib/scheduling'
import Slider from '../common/Slider'
import SegmentedControl from '../common/SegmentedControl'
import WorkloadTypeSelector from '../calculator/WorkloadTypeSelector'
import GlassCard from '../common/GlassCard'

export default function WhatIfControls({
  config,
  onChange,
}: {
  config: WhatIfConfig
  onChange: (config: WhatIfConfig) => void
}) {
  return (
    <GlassCard className="p-6 lg:p-7" strong>
      <h3 className="font-display text-lg font-medium mb-5">Configure the "after" scenario</h3>

      <div className="space-y-6">
        <Slider
          label="GPU load"
          min={5}
          max={100}
          value={config.gpuLoad}
          onChange={(gpuLoad) => onChange({ ...config, gpuLoad })}
          valueLabel={`${config.gpuLoad}%`}
        />

        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Workload type</p>
          <WorkloadTypeSelector value={config.workloadType} onChange={(workloadType) => onChange({ ...config, workloadType })} />
        </div>

        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Data center</p>
          <SegmentedControl
            options={DATA_CENTERS.map((dc) => ({ value: dc.id, label: dc.code }))}
            value={config.dataCenterId}
            onChange={(dataCenterId) => onChange({ ...config, dataCenterId })}
          />
        </div>

        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Cooling method</p>
          <SegmentedControl
            options={COOLING_METHODS.map((c) => ({ value: c.id, label: c.name.split(' ')[0] }))}
            value={config.coolingMethodId}
            onChange={(coolingMethodId) => onChange({ ...config, coolingMethodId })}
          />
        </div>

        <Slider
          label="Execution time"
          min={0}
          max={23}
          value={config.executionHour}
          onChange={(executionHour) => onChange({ ...config, executionHour })}
          valueLabel={formatHour(config.executionHour)}
        />
      </div>
    </GlassCard>
  )
}
