import { Sparkles } from 'lucide-react'
import type { CalculatorInput } from '../../types'
import GlassCard from '../common/GlassCard'
import SectionHeading from '../common/SectionHeading'
import WorkloadTypeSelector from './WorkloadTypeSelector'
import Slider from '../common/Slider'
import SegmentedControl from '../common/SegmentedControl'
import { buttonClasses } from '../common/Button'

interface CalculatorFormProps {
  input: CalculatorInput
  onChange: (input: CalculatorInput) => void
  onAnalyze: () => void
}

export default function CalculatorForm({ input, onChange, onAnalyze }: CalculatorFormProps) {
  return (
    <GlassCard className="p-6 lg:p-8" strong>
      <SectionHeading
        title="WaterWise AI calculator"
        description="Configure a workload to see its simulated compute, water, and energy footprint."
      />

      <div className="mt-7 space-y-7">
        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Workload type</p>
          <WorkloadTypeSelector value={input.workloadType} onChange={(workloadType) => onChange({ ...input, workloadType })} />
        </div>

        <Slider
          label="Number of requests"
          min={1}
          max={input.workloadType === 'training' ? 20 : 500}
          value={input.requests}
          onChange={(requests) => onChange({ ...input, requests })}
          valueLabel={input.requests.toLocaleString()}
        />

        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Workload size</p>
          <SegmentedControl
            options={[
              { value: 'small', label: 'Small' },
              { value: 'medium', label: 'Medium' },
              { value: 'large', label: 'Large' },
            ]}
            value={input.size}
            onChange={(size) => onChange({ ...input, size })}
          />
        </div>

        <div>
          <p className="text-sm text-abyss-100/70 mb-2.5">Approximate GPU intensity</p>
          <SegmentedControl
            options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
            ]}
            value={input.gpuIntensity}
            onChange={(gpuIntensity) => onChange({ ...input, gpuIntensity })}
          />
        </div>

        <button onClick={onAnalyze} className={buttonClasses('primary', 'w-full')}>
          <Sparkles size={18} />
          Analyze impact
        </button>
      </div>
    </GlassCard>
  )
}
