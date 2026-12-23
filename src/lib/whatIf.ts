import type { GpuIntensity, WorkloadType } from '../types'
import { calculateImpact } from './calculations'
import { DATA_CENTERS } from './dataCenters'
import { COOLING_METHODS } from './cooling'
import { getHourlyConditions } from './scheduling'

export interface WhatIfConfig {
  gpuLoad: number
  workloadType: WorkloadType
  dataCenterId: string
  coolingMethodId: string
  executionHour: number
}

export interface WhatIfImpact {
  waterLiters: number
  energyKwh: number
  coolingLoadPercent: number
  carbonUnits: number
}

const REFERENCE_REQUESTS = 5000

function gpuLoadToIntensity(gpuLoad: number): GpuIntensity {
  if (gpuLoad < 40) return 'low'
  if (gpuLoad < 75) return 'medium'
  return 'high'
}

export function computeWhatIfImpact(config: WhatIfConfig): WhatIfImpact {
  const dc = DATA_CENTERS.find((d) => d.id === config.dataCenterId) ?? DATA_CENTERS[0]
  const cooling = COOLING_METHODS.find((c) => c.id === config.coolingMethodId) ?? COOLING_METHODS[0]
  const hourCondition = getHourlyConditions()[config.executionHour] ?? getHourlyConditions()[0]

  const base = calculateImpact({
    workloadType: config.workloadType,
    requests: REFERENCE_REQUESTS,
    size: 'medium',
    gpuIntensity: gpuLoadToIntensity(config.gpuLoad),
  })

  const coolingWaterMultiplier = cooling.waterImpact / 50
  const coolingEnergyMultiplier = cooling.energyImpact / 50
  const dcWaterMultiplier = dc.waterStress / 50
  const dcEnergyMultiplier = 1 + (100 - dc.energyAvailability) / 200

  const waterLiters = base.waterLiters.mid * coolingWaterMultiplier * dcWaterMultiplier
  const energyKwh = base.energyKwh * coolingEnergyMultiplier * dcEnergyMultiplier

  const coolingLoadPercent = Math.max(
    0,
    Math.min(100, config.gpuLoad * 0.85 - dc.coolingEfficiency * 0.12 + cooling.energyImpact * 0.15),
  )

  // Carbon impact is a relative, simulated unit driven by how "clean" the
  // energy is at that hour and location — not a real gCO2 measurement.
  const carbonFactor = Math.max(
    0.2,
    (100 - hourCondition.renewablePercent) / 100 + (100 - dc.energyAvailability) / 250,
  )
  const carbonUnits = energyKwh * carbonFactor

  return { waterLiters, energyKwh, coolingLoadPercent, carbonUnits }
}

export const BEFORE_BASELINE: WhatIfConfig = {
  gpuLoad: 85,
  workloadType: 'image',
  dataCenterId: 'dc-d',
  coolingMethodId: 'air',
  executionHour: 14,
}

export const DEFAULT_AFTER: WhatIfConfig = {
  gpuLoad: 85,
  workloadType: 'image',
  dataCenterId: 'dc-c',
  coolingMethodId: 'closed-loop',
  executionHour: 3,
}

export function percentChange(before: number, after: number): number {
  if (before === 0) return 0
  return Math.round(((before - after) / before) * 100)
}
