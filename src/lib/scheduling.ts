export interface HourlyCondition {
  hour: number
  temperatureC: number
  waterStress: number
  renewablePercent: number
  impactScore: number
}

// Simulated diurnal curves for a fictional region: temperature peaks in the
// afternoon, water stress tracks it with a short lag, and renewable
// availability (a mix of solar and baseline wind) peaks around midday.
const TEMPERATURE_C = [19, 18, 17, 17, 16, 17, 19, 21, 24, 27, 29, 31, 33, 34, 34, 33, 31, 28, 25, 23, 22, 21, 20, 19]
const WATER_STRESS = [38, 36, 34, 33, 32, 34, 38, 42, 48, 54, 58, 62, 66, 68, 68, 66, 62, 56, 50, 46, 44, 42, 40, 38]
const RENEWABLE_PERCENT = [30, 28, 25, 22, 20, 22, 28, 38, 50, 60, 68, 74, 78, 80, 78, 72, 62, 50, 40, 34, 32, 30, 30, 30]

function computeImpactScore(temperatureC: number, waterStress: number, renewablePercent: number): number {
  const tempBadness = Math.max(0, Math.min(100, ((temperatureC - 15) / 20) * 100))
  const renewableBadness = 100 - renewablePercent
  return tempBadness * 0.35 + waterStress * 0.45 + renewableBadness * 0.2
}

export function getHourlyConditions(): HourlyCondition[] {
  return TEMPERATURE_C.map((temperatureC, hour) => ({
    hour,
    temperatureC,
    waterStress: WATER_STRESS[hour],
    renewablePercent: RENEWABLE_PERCENT[hour],
    impactScore: computeImpactScore(temperatureC, WATER_STRESS[hour], RENEWABLE_PERCENT[hour]),
  }))
}

export function getBestHour(conditions: HourlyCondition[]): HourlyCondition {
  return conditions.reduce((best, c) => (c.impactScore < best.impactScore ? c : best), conditions[0])
}

export function formatHour(hour: number): string {
  const period = hour < 12 ? 'AM' : 'PM'
  const displayHour = hour % 12 === 0 ? 12 : hour % 12
  return `${displayHour}:00 ${period}`
}
