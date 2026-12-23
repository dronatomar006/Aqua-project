import type { WorkloadPriority } from './priority'

export interface DataCenter {
  id: string
  code: string
  name: string
  region: string
  /** 0-100, higher = more water-stressed local environment */
  waterStress: number
  /** 0-100, higher = more spare renewable/grid energy available */
  energyAvailability: number
  latencyMs: number
  /** 0-100, higher = more free capacity available right now */
  capacityAvailable: number
  /** 0-100, higher = more efficient cooling infrastructure (closer to ideal WUE) */
  coolingEfficiency: number
  /** Baseline ambient temperature in normal conditions, °C */
  temperatureC: number
}

export const DATA_CENTERS: DataCenter[] = [
  {
    id: 'dc-a',
    code: 'DC-A',
    name: 'Pacific Northwest',
    region: 'Hydro-powered, temperate climate',
    waterStress: 22,
    energyAvailability: 78,
    latencyMs: 45,
    capacityAvailable: 62,
    coolingEfficiency: 88,
    temperatureC: 18,
  },
  {
    id: 'dc-b',
    code: 'DC-B',
    name: 'Desert Southwest',
    region: 'Solar-heavy grid, arid climate',
    waterStress: 81,
    energyAvailability: 84,
    latencyMs: 20,
    capacityAvailable: 40,
    coolingEfficiency: 70,
    temperatureC: 34,
  },
  {
    id: 'dc-c',
    code: 'DC-C',
    name: 'Nordic',
    region: 'Wind & hydro, cold climate',
    waterStress: 9,
    energyAvailability: 91,
    latencyMs: 110,
    capacityAvailable: 85,
    coolingEfficiency: 96,
    temperatureC: 8,
  },
  {
    id: 'dc-d',
    code: 'DC-D',
    name: 'Southeast Asia',
    region: 'Mixed grid, tropical climate',
    waterStress: 54,
    energyAvailability: 46,
    latencyMs: 15,
    capacityAvailable: 30,
    coolingEfficiency: 62,
    temperatureC: 31,
  },
]

const URGENCY_WEIGHTS: Record<WorkloadPriority, { latency: number; capacity: number; sustainability: number }> = {
  critical: { latency: 0.5, capacity: 0.3, sustainability: 0.2 },
  high: { latency: 0.35, capacity: 0.25, sustainability: 0.4 },
  normal: { latency: 0.2, capacity: 0.2, sustainability: 0.6 },
  flexible: { latency: 0.05, capacity: 0.15, sustainability: 0.8 },
}

export interface RoutingScore {
  dataCenter: DataCenter
  score: number
  latencyGoodness: number
  sustainabilityScore: number
}

function latencyGoodness(latencyMs: number): number {
  return Math.max(0, 100 - (latencyMs / 150) * 100)
}

function sustainabilityScore(dc: DataCenter): number {
  const waterGoodness = 100 - dc.waterStress
  return (waterGoodness + dc.energyAvailability + dc.coolingEfficiency) / 3
}

export function scoreDataCenters(urgency: WorkloadPriority, centers: DataCenter[] = DATA_CENTERS): RoutingScore[] {
  const weights = URGENCY_WEIGHTS[urgency]
  return centers.map((dc) => {
    const lat = latencyGoodness(dc.latencyMs)
    const sus = sustainabilityScore(dc)
    const score = lat * weights.latency + dc.capacityAvailable * weights.capacity + sus * weights.sustainability
    return { dataCenter: dc, score, latencyGoodness: lat, sustainabilityScore: sus }
  }).sort((a, b) => b.score - a.score)
}

export function getRoutingReason(top: RoutingScore, urgency: WorkloadPriority): string {
  const dc = top.dataCenter
  const reasons: string[] = []

  if (urgency === 'critical' || urgency === 'high') {
    reasons.push(`low latency (${dc.latencyMs}ms)`)
  }
  if (top.sustainabilityScore > 75) {
    reasons.push('low water stress and efficient cooling')
  }
  if (dc.capacityAvailable > 55) {
    reasons.push('ample spare capacity')
  }
  if (dc.energyAvailability > 75) {
    reasons.push('strong renewable energy availability')
  }

  if (reasons.length === 0) {
    reasons.push('the best overall balance of latency, capacity and sustainability for this workload')
  }

  return `${dc.name} (${dc.code}) was recommended for its ${reasons.slice(0, 2).join(' and ')}.`
}
