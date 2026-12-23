import { useState } from 'react'
import { BEFORE_BASELINE, DEFAULT_AFTER, computeWhatIfImpact } from '../lib/whatIf'
import SectionHeading from '../components/common/SectionHeading'
import WhatIfControls from '../components/whatif/WhatIfControls'
import ComparisonPanel from '../components/whatif/ComparisonPanel'
import BeforeSummaryCard from '../components/whatif/BeforeSummaryCard'

export default function WhatIf() {
  const [afterConfig, setAfterConfig] = useState(DEFAULT_AFTER)

  const before = computeWhatIfImpact(BEFORE_BASELINE)
  const after = computeWhatIfImpact(afterConfig)

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="max-w-3xl mb-10">
        <SectionHeading
          title="What-if simulator"
          description="Change GPU load, workload type, data center, cooling method and execution time, and see the estimated before/after impact update instantly."
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-start max-w-6xl">
        <div className="space-y-6">
          <WhatIfControls config={afterConfig} onChange={setAfterConfig} />
          <BeforeSummaryCard config={BEFORE_BASELINE} />
        </div>
        <ComparisonPanel before={before} after={after} />
      </div>
    </div>
  )
}
