import type { CalculatorInput, GpuIntensity, WorkloadSize, WorkloadType } from '../types'
import { calculateImpact } from './calculations'

export interface AiTrend {
  id: string
  name: string
  description: string
  workloadType: WorkloadType
  size: WorkloadSize
  gpuIntensity: GpuIntensity
  /** Daily request volume in millions, oldest to most recent (14 days). All simulated/fictional. */
  history: number[]
}

export const AI_TRENDS: AiTrend[] = [
  {
    id: 'portrait-filter',
    name: 'AI Portrait Filter Challenge',
    description: 'A viral photo filter trend turning selfies into stylized portraits, shared across social apps.',
    workloadType: 'image',
    size: 'medium',
    gpuIntensity: 'medium',
    history: [2.1, 2.4, 3.0, 4.1, 5.8, 8.2, 11.6, 15.9, 20.4, 24.8, 27.9, 29.6, 30.4, 30.8],
  },
  {
    id: 'movie-recap-bot',
    name: 'One-Line Movie Recap Bot',
    description: 'A chatbot format where people ask for absurdly short movie recaps and share the funniest ones.',
    workloadType: 'text',
    size: 'small',
    gpuIntensity: 'low',
    history: [8, 9.5, 12, 16, 22, 30, 41, 55, 68, 79, 86, 90, 92, 93],
  },
  {
    id: 'dream-sequence-video',
    name: 'Dream Sequence Video Generator',
    description: 'Short surreal video clips generated from a text prompt describing a dream, popular on video platforms.',
    workloadType: 'video',
    size: 'large',
    gpuIntensity: 'high',
    history: [0.3, 0.4, 0.6, 0.9, 1.4, 2.1, 3.0, 4.2, 5.6, 6.9, 7.8, 8.3, 8.6, 8.7],
  },
  {
    id: 'study-buddy',
    name: 'Synthetic Study Buddy',
    description: 'An always-on AI study companion trend among students during exam season, generating practice Q&A.',
    workloadType: 'text',
    size: 'medium',
    gpuIntensity: 'medium',
    history: [4, 4.5, 5.5, 7, 9.5, 12.5, 16, 19.5, 22.5, 24.8, 26.2, 27, 27.4, 27.6],
  },
]

export interface TrendPipelineStage {
  label: string
  value: string
  caption: string
}

/** Requests → compute → cooling → water, for the visual pipeline. */
export function getTrendPipeline(trend: AiTrend): TrendPipelineStage[] {
  const latestMillions = trend.history[trend.history.length - 1]
  const input: CalculatorInput = {
    workloadType: trend.workloadType,
    requests: Math.round(latestMillions * 1_000_000),
    size: trend.size,
    gpuIntensity: trend.gpuIntensity,
  }
  const result = calculateImpact(input)

  return [
    { label: 'AI trend', value: trend.name, caption: 'Viral request pattern' },
    { label: 'Requests', value: `${latestMillions.toFixed(1)}M / day`, caption: 'Estimated daily volume' },
    { label: 'Compute demand', value: `${(result.computeUnits / 1000).toFixed(1)}K units`, caption: 'Estimated aggregate compute' },
    {
      label: 'Cooling demand',
      value: `${result.energyKwh.toLocaleString(undefined, { maximumFractionDigits: 0 })} kWh`,
      caption: 'Estimated energy for compute + cooling',
    },
    {
      label: 'Water demand',
      value: `${Math.round(result.waterLiters.mid).toLocaleString()} L / day`,
      caption: 'Estimated aggregate cooling water',
    },
  ]
}

export function getTrendGrowthPercent(trend: AiTrend): number {
  const first = trend.history[0]
  const last = trend.history[trend.history.length - 1]
  return Math.round(((last - first) / first) * 100)
}
