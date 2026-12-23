export interface TwinMetrics {
  gpuUtilization: number
  temperatureC: number
  coolingLoadPercent: number
  waterUsageLph: number
  energyUsageKw: number
  wue: number
  capacityAvailable: number
}

/**
 * Everything the digital twin displays is a deterministic function of a
 * single 0-100 "workload intensity" slider, so moving the slider produces an
 * immediate, physically-plausible response across every gauge at once.
 */
export function computeTwinMetrics(intensity: number): TwinMetrics {
  const i = Math.max(0, Math.min(100, intensity))

  const gpuUtilization = i
  const temperatureC = 21 + i * 0.34
  const coolingLoadPercent = Math.min(100, i * 0.9 + 6)
  const waterUsageLph = 8 + i * 4.1
  const energyUsageKw = 12 + i * 3.7
  const wue = waterUsageLph / energyUsageKw
  const capacityAvailable = Math.max(2, 100 - i * 0.7)

  return { gpuUtilization, temperatureC, coolingLoadPercent, waterUsageLph, energyUsageKw, wue, capacityAvailable }
}

export function temperatureColor(temperatureC: number): string {
  if (temperatureC < 32) return '#22D3EE'
  if (temperatureC < 45) return '#F5B342'
  return '#F0725E'
}
