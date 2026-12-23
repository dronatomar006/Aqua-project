export interface AquaScoreFactor {
  label: string
  score: number
  weight: number
  description: string
}

export const AQUA_SCORE_FACTORS: AquaScoreFactor[] = [
  { label: 'Efficient workloads', score: 86, weight: 0.2, description: 'Share of requests sized appropriately for the task' },
  { label: 'Reduced unnecessary compute', score: 78, weight: 0.2, description: 'Smart AI Suggestions applied instead of skipped' },
  { label: 'Smart scheduling', score: 74, weight: 0.15, description: 'Flexible workloads shifted to lower-impact windows' },
  { label: 'Smart routing', score: 88, weight: 0.15, description: 'Workloads routed to well-matched data centers' },
  { label: 'Water-efficient cooling', score: 81, weight: 0.15, description: 'Use of closed-loop and direct-to-chip cooling' },
  { label: 'Lower freshwater dependency', score: 79, weight: 0.15, description: 'Reclaimed and rainwater share of cooling supply' },
]

export function getAquaScore(): number {
  const weighted = AQUA_SCORE_FACTORS.reduce((sum, f) => sum + f.score * f.weight, 0)
  return Math.round(weighted)
}
