import type { WorkloadType } from '../types'
import { WORKLOAD_LABELS } from './calculations'

export type AnalyticsFilter = 'day' | 'week' | 'month' | 'year'

export interface AnalyticsPoint {
  label: string
  waterLiters: number
  energyKwh: number
  computeUtilization: number
}

function round(n: number) {
  return Math.round(n)
}

function buildSeries(
  length: number,
  labelFor: (i: number) => string,
  waterBase: number,
  waterAmplitude: number,
  growthPerStep = 0,
): AnalyticsPoint[] {
  return Array.from({ length }, (_, i) => {
    const water = waterBase + waterAmplitude * Math.sin(i * 0.7 + 1) + growthPerStep * i
    const energy = water / 11.5 + Math.cos(i * 0.5) * (waterAmplitude / 40)
    const computeUtilization = Math.max(20, Math.min(96, 55 + 28 * Math.sin(i * 0.55 + 0.6)))
    return {
      label: labelFor(i),
      waterLiters: Math.max(0, round(water)),
      energyKwh: Math.max(0, round(energy)),
      computeUtilization: round(computeUtilization),
    }
  })
}

export function getAnalyticsSeries(filter: AnalyticsFilter): AnalyticsPoint[] {
  switch (filter) {
    case 'day':
      return buildSeries(24, (i) => `${i}:00`, 620, 260)
    case 'week':
      return buildSeries(7, (i) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], 15800, 2600)
    case 'month':
      return buildSeries(30, (i) => `D${i + 1}`, 16500, 3200, 90)
    case 'year':
      return buildSeries(
        12,
        (i) => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
        430000,
        95000,
        6500,
      )
  }
}

export interface WorkloadShare {
  type: WorkloadType
  label: string
  percent: number
  color: string
}

export const WORKLOAD_DISTRIBUTION: WorkloadShare[] = [
  { type: 'text', label: WORKLOAD_LABELS.text, percent: 38, color: '#5EEAD4' },
  { type: 'image', label: WORKLOAD_LABELS.image, percent: 31, color: '#22D3EE' },
  { type: 'data', label: WORKLOAD_LABELS.data, percent: 17, color: '#0EA5A4' },
  { type: 'video', label: WORKLOAD_LABELS.video, percent: 9, color: '#F5B342' },
  { type: 'training', label: WORKLOAD_LABELS.training, percent: 5, color: '#F0725E' },
]

export interface AnalyticsSummary {
  totalWaterLiters: number
  totalEnergyKwh: number
  avgComputeUtilization: number
  avgWue: number
  waterSavedLiters: number
  optimizationPercent: number
}

const OPTIMIZATION_PERCENT_BY_FILTER: Record<AnalyticsFilter, number> = {
  day: 19,
  week: 21,
  month: 23,
  year: 26,
}

export function getAnalyticsSummary(filter: AnalyticsFilter): AnalyticsSummary {
  const series = getAnalyticsSeries(filter)
  const totalWaterLiters = series.reduce((sum, p) => sum + p.waterLiters, 0)
  const totalEnergyKwh = series.reduce((sum, p) => sum + p.energyKwh, 0)
  const avgComputeUtilization = series.reduce((sum, p) => sum + p.computeUtilization, 0) / series.length
  const avgWue = totalWaterLiters / totalEnergyKwh
  const optimizationPercent = OPTIMIZATION_PERCENT_BY_FILTER[filter]
  const waterSavedLiters = totalWaterLiters * (optimizationPercent / (100 - optimizationPercent))

  return { totalWaterLiters, totalEnergyKwh, avgComputeUtilization, avgWue, waterSavedLiters, optimizationPercent }
}
