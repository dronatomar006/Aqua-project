import type { DataCenter } from './dataCenters'
import { DATA_CENTERS } from './dataCenters'

export type WeatherScenario = 'normal' | 'heatwave' | 'highCoolingDemand'

export interface ScenarioMeta {
  label: string
  description: string
}

export const WEATHER_SCENARIOS: Record<WeatherScenario, ScenarioMeta> = {
  normal: { label: 'Normal conditions', description: 'Typical temperature, water stress and grid conditions.' },
  heatwave: {
    label: 'Heatwave',
    description: 'Elevated ambient temperature drives up water stress and makes cooling systems work harder.',
  },
  highCoolingDemand: {
    label: 'High cooling demand',
    description: 'A regional spike in cooling demand strains the local energy grid, independent of temperature.',
  },
}

const ADJUSTMENTS: Record<WeatherScenario, { temp: number; waterStress: number; coolingEfficiency: number; energyAvailability: number }> = {
  normal: { temp: 0, waterStress: 0, coolingEfficiency: 0, energyAvailability: 0 },
  heatwave: { temp: 8, waterStress: 18, coolingEfficiency: -10, energyAvailability: -5 },
  highCoolingDemand: { temp: 3, waterStress: 10, coolingEfficiency: -5, energyAvailability: -15 },
}

function clamp(v: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v))
}

export function getAdjustedDataCenters(scenario: WeatherScenario): DataCenter[] {
  const adj = ADJUSTMENTS[scenario]
  return DATA_CENTERS.map((dc) => ({
    ...dc,
    temperatureC: dc.temperatureC + adj.temp,
    waterStress: clamp(dc.waterStress + adj.waterStress),
    coolingEfficiency: clamp(dc.coolingEfficiency + adj.coolingEfficiency),
    energyAvailability: clamp(dc.energyAvailability + adj.energyAvailability),
  }))
}

export type WaterStressTier = 'Low' | 'Moderate' | 'High'

export function getWaterStressTier(waterStress: number): WaterStressTier {
  if (waterStress < 35) return 'Low'
  if (waterStress <= 65) return 'Moderate'
  return 'High'
}

export const WATER_STRESS_TIER_COLOR: Record<WaterStressTier, string> = {
  Low: '#5EEAD4',
  Moderate: '#F5B342',
  High: '#F0725E',
}
