export type BudgetRisk = 'Low' | 'Moderate' | 'High'

// A fictional month, 30 days, with 19 days of usage already recorded.
export const DAYS_IN_MONTH = 30
export const DAILY_USAGE_LITERS = [
  14200, 13800, 15100, 16400, 15900, 14700, 13200, 15600, 17200, 18100, 17600, 16900, 18400, 19200, 20100, 19700,
  21300, 22400, 21800,
]

export const MONTHLY_BUDGET_LITERS = 500000

export interface WaterBudgetSummary {
  monthlyBudgetLiters: number
  currentUsageLiters: number
  remainingLiters: number
  projectedUsageLiters: number
  dailyBudgetPace: number
  daysElapsed: number
  risk: BudgetRisk
  percentUsed: number
  percentProjected: number
}

export function getWaterBudgetSummary(): WaterBudgetSummary {
  const daysElapsed = DAILY_USAGE_LITERS.length
  const currentUsageLiters = DAILY_USAGE_LITERS.reduce((a, b) => a + b, 0)
  const averageDaily = currentUsageLiters / daysElapsed
  const projectedUsageLiters = averageDaily * DAYS_IN_MONTH
  const remainingLiters = Math.max(0, MONTHLY_BUDGET_LITERS - currentUsageLiters)
  const percentProjected = (projectedUsageLiters / MONTHLY_BUDGET_LITERS) * 100

  const risk: BudgetRisk = percentProjected < 85 ? 'Low' : percentProjected <= 105 ? 'Moderate' : 'High'

  return {
    monthlyBudgetLiters: MONTHLY_BUDGET_LITERS,
    currentUsageLiters,
    remainingLiters,
    projectedUsageLiters,
    dailyBudgetPace: MONTHLY_BUDGET_LITERS / DAYS_IN_MONTH,
    daysElapsed,
    risk,
    percentUsed: (currentUsageLiters / MONTHLY_BUDGET_LITERS) * 100,
    percentProjected,
  }
}

export const BUDGET_RECOMMENDATIONS = [
  'Shift flexible workloads to lower-impact overnight windows',
  'Reduce redundant inference with caching and de-duplication',
  'Apply Smart AI Suggestions to trim unnecessary compute before it runs',
  'Improve cooling efficiency by favoring closed-loop or direct-to-chip systems',
]
