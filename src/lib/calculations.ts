import type {
  CalculatorInput,
  GpuIntensity,
  ImpactLevel,
  ImpactResult,
  OptimizationSuggestion,
  WorkloadSize,
  WorkloadType,
} from '../types'

/**
 * Baseline resource use per single request, at "medium" size and "medium" GPU
 * intensity. These are illustrative, simulated coefficients for a demo
 * platform — not measured figures from any real provider.
 */
const WORKLOAD_BASELINE: Record<WorkloadType, { waterMl: number; energyWh: number; computeUnits: number }> = {
  text: { waterMl: 4, energyWh: 3, computeUnits: 1 },
  image: { waterMl: 45, energyWh: 28, computeUnits: 6 },
  video: { waterMl: 320, energyWh: 210, computeUnits: 40 },
  training: { waterMl: 180000, energyWh: 95000, computeUnits: 12000 },
  data: { waterMl: 18, energyWh: 11, computeUnits: 3 },
}

export const WORKLOAD_LABELS: Record<WorkloadType, string> = {
  text: 'Text generation',
  image: 'Image generation',
  video: 'Video generation',
  training: 'Model training',
  data: 'Data processing',
}

const SIZE_MULTIPLIER: Record<WorkloadSize, number> = { small: 0.55, medium: 1, large: 1.9 }
const GPU_MULTIPLIER: Record<GpuIntensity, number> = { low: 0.65, medium: 1, high: 1.7 }

function impactLevelFromWater(waterLitersMid: number, workloadType: WorkloadType): ImpactLevel {
  // Thresholds are scaled per workload type since a single training run is
  // naturally far more water-intensive than a single text request.
  const scale = workloadType === 'training' ? 1000 : workloadType === 'video' ? 5 : 1
  if (waterLitersMid < 2 * scale) return 'Low'
  if (waterLitersMid < 20 * scale) return 'Moderate'
  return 'High'
}

export function calculateImpact(input: CalculatorInput): ImpactResult {
  const base = WORKLOAD_BASELINE[input.workloadType]
  const sizeMult = SIZE_MULTIPLIER[input.size]
  const gpuMult = GPU_MULTIPLIER[input.gpuIntensity]
  const requests = Math.max(1, input.requests)

  const totalWaterMl = base.waterMl * sizeMult * gpuMult * requests
  const totalEnergyWh = base.energyWh * sizeMult * gpuMult * requests
  const totalCompute = base.computeUnits * sizeMult * gpuMult * requests

  const waterLitersMid = totalWaterMl / 1000
  const waterLiters = { low: waterLitersMid * 0.82, mid: waterLitersMid, high: waterLitersMid * 1.22 }

  // More requests smooths out per-request variance, so confidence rises with
  // volume and falls for the least predictable workload types.
  const volumeConfidence = Math.min(24, Math.log10(requests + 1) * 12)
  const typeBaseConfidence: Record<WorkloadType, number> = {
    text: 70,
    image: 66,
    video: 60,
    training: 58,
    data: 68,
  }
  const confidencePercent = Math.round(
    Math.min(96, typeBaseConfidence[input.workloadType] + volumeConfidence),
  )

  return {
    input,
    computeUnits: Math.round(totalCompute),
    waterLiters,
    energyKwh: totalEnergyWh / 1000,
    impactLevel: impactLevelFromWater(waterLitersMid, input.workloadType),
    confidencePercent,
  }
}

/**
 * Detects unnecessary compute and proposes a lighter-weight way to reach the
 * same outcome — e.g. generating a handful of image candidates and refining
 * the best one instead of generating dozens up front.
 */
export function getOptimizationSuggestion(input: CalculatorInput): OptimizationSuggestion {
  const { workloadType, requests, size } = input

  if (workloadType === 'image' && requests >= 8) {
    const keep = Math.max(3, Math.round(requests * 0.25))
    return {
      applicable: true,
      headline: 'Generate fewer candidates, then refine',
      originalDescription: `Generate ${requests} images`,
      optimizedDescription: `Generate ${keep} images, select the best one, and refine it`,
      computeReductionPercent: Math.round((1 - keep / requests) * 100 * 0.85),
    }
  }

  if (workloadType === 'video' && requests >= 3) {
    const keep = Math.max(1, Math.round(requests * 0.4))
    return {
      applicable: true,
      headline: 'Storyboard first, render once',
      originalDescription: `Render ${requests} full video variations`,
      optimizedDescription: `Render ${keep} short preview${keep > 1 ? 's' : ''}, pick a direction, then render one final pass`,
      computeReductionPercent: Math.round((1 - keep / requests) * 100 * 0.8),
    }
  }

  if (workloadType === 'text' && requests >= 100) {
    return {
      applicable: true,
      headline: 'Cache and de-duplicate repeated prompts',
      originalDescription: `${requests} independent text requests`,
      optimizedDescription: 'Cache repeated prompts and batch similar requests together',
      computeReductionPercent: 22,
    }
  }

  if (workloadType === 'training' && size === 'large') {
    return {
      applicable: true,
      headline: 'Use mixed precision and early stopping',
      originalDescription: 'Full-precision training for the full schedule',
      optimizedDescription: 'Mixed-precision training with early stopping once validation plateaus',
      computeReductionPercent: 24,
    }
  }

  if (workloadType === 'data' && requests >= 50) {
    return {
      applicable: true,
      headline: 'Deduplicate and sample before full processing',
      originalDescription: `Process all ${requests} records in full`,
      optimizedDescription: 'Deduplicate records and process a representative sample first',
      computeReductionPercent: 18,
    }
  }

  return {
    applicable: false,
    headline: 'This workload already looks efficient',
    originalDescription: `${requests} ${WORKLOAD_LABELS[workloadType].toLowerCase()} request${requests === 1 ? '' : 's'}`,
    optimizedDescription: 'No unnecessary compute detected at this volume',
    computeReductionPercent: 0,
  }
}

export function applyReduction(value: number, reductionPercent: number): number {
  return value * (1 - reductionPercent / 100)
}
