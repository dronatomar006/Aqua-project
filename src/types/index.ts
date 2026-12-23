import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

export type ImpactLevel = 'Low' | 'Moderate' | 'High'

export type WorkloadType = 'text' | 'image' | 'video' | 'training' | 'data'

export type WorkloadSize = 'small' | 'medium' | 'large'

export type GpuIntensity = 'low' | 'medium' | 'high'

export interface CalculatorInput {
  workloadType: WorkloadType
  requests: number
  size: WorkloadSize
  gpuIntensity: GpuIntensity
}

export interface ImpactResult {
  input: CalculatorInput
  computeUnits: number
  waterLiters: { low: number; high: number; mid: number }
  energyKwh: number
  impactLevel: ImpactLevel
  confidencePercent: number
}

export interface OptimizationSuggestion {
  applicable: boolean
  headline: string
  originalDescription: string
  optimizedDescription: string
  computeReductionPercent: number
}

export interface WaterReceiptData {
  result: ImpactResult
  optimizationApplied: boolean
  suggestion: OptimizationSuggestion
  finalWaterLiters: { low: number; high: number; mid: number }
  finalEnergyKwh: number
  finalComputeUnits: number
  createdAt: number
}
