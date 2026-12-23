export type WorkloadPriority = 'critical' | 'high' | 'normal' | 'flexible'

export interface PriorityMeta {
  label: string
  description: string
  examples: string
  schedulingBehavior: string
  textClass: string
  bgClass: string
  borderClass: string
  dotClass: string
}

export const PRIORITY_ORDER: WorkloadPriority[] = ['critical', 'high', 'normal', 'flexible']

export const PRIORITY_META: Record<WorkloadPriority, PriorityMeta> = {
  critical: {
    label: 'Critical',
    description: 'Must complete immediately, regardless of environmental conditions.',
    examples: 'Live fraud detection, medical triage support, production incident response',
    schedulingBehavior: 'Always runs now. Never delayed or rerouted for efficiency.',
    textClass: 'text-coral-400',
    bgClass: 'bg-coral-400/10',
    borderClass: 'border-coral-400/30',
    dotClass: 'bg-coral-400',
  },
  high: {
    label: 'High priority',
    description: 'Time-sensitive, but can tolerate a short delay if conditions are poor.',
    examples: 'Customer-facing chat responses, same-day content generation',
    schedulingBehavior: 'Runs now unless conditions are unusually poor; may shift by up to an hour.',
    textClass: 'text-amber-400',
    bgClass: 'bg-amber-400/10',
    borderClass: 'border-amber-400/30',
    dotClass: 'bg-amber-400',
  },
  normal: {
    label: 'Normal',
    description: 'No strict deadline. Benefits from a better operating window when one is available soon.',
    examples: 'Batch image generation, internal reports, routine data processing',
    schedulingBehavior: 'Scheduled within the next several hours to the best available window.',
    textClass: 'text-aqua-400',
    bgClass: 'bg-aqua-500/10',
    borderClass: 'border-aqua-500/30',
    dotClass: 'bg-aqua-400',
  },
  flexible: {
    label: 'Flexible',
    description: 'No deadline at all. Can shift freely to whenever conditions are lowest-impact.',
    examples: 'Model training, large-scale data processing, overnight batch jobs',
    schedulingBehavior: 'Shifted to the lowest-impact window in the next 24 hours, wherever that falls.',
    textClass: 'text-aqua-500',
    bgClass: 'bg-aqua-600/10',
    borderClass: 'border-aqua-600/30',
    dotClass: 'bg-aqua-600',
  },
}
