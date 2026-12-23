import { Zap, Clock } from 'lucide-react'
import type { HourlyCondition } from '../../lib/scheduling'
import { formatHour } from '../../lib/scheduling'
import type { WorkloadPriority } from '../../lib/priority'
import { buttonClasses } from '../common/Button'
import GlassCard from '../common/GlassCard'

interface ScheduleRecommendationProps {
  priority: WorkloadPriority
  conditions: HourlyCondition[]
  currentHour: number
  bestHour: HourlyCondition
  choice: 'now' | 'later' | null
  onChoose: (choice: 'now' | 'later') => void
}

export default function ScheduleRecommendation({
  priority,
  conditions,
  currentHour,
  bestHour,
  choice,
  onChoose,
}: ScheduleRecommendationProps) {
  const current = conditions[currentHour]
  const improvement = Math.max(0, Math.round(((current.impactScore - bestHour.impactScore) / current.impactScore) * 100))
  const isCritical = priority === 'critical'
  const alreadyGood = improvement < 8

  return (
    <GlassCard className="p-6 lg:p-7" glow>
      <h3 className="font-display text-lg font-medium">Smart scheduling</h3>

      <div className="mt-4 flex gap-3">
        <button onClick={() => onChoose('now')} className={buttonClasses(choice === 'now' ? 'primary' : 'secondary')}>
          <Zap size={16} /> Run now
        </button>
        <button
          onClick={() => onChoose('later')}
          disabled={isCritical}
          className={buttonClasses(choice === 'later' ? 'primary' : 'secondary')}
        >
          <Clock size={16} /> Schedule later
        </button>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 p-4 text-sm leading-relaxed">
        {isCritical ? (
          <p className="text-abyss-100/70">
            This workload is marked <span className="text-coral-400 font-medium">Critical</span>, so it runs immediately and is
            not delayed for environmental conditions — even though the current window isn't the lowest-impact one available today.
          </p>
        ) : alreadyGood ? (
          <p className="text-abyss-100/70">
            Current conditions (<span className="text-white">{formatHour(currentHour)}</span>) are already close to the best
            available window today. Running now is a reasonable choice.
          </p>
        ) : (
          <p className="text-abyss-100/70">
            Scheduling this workload for <span className="text-aqua-400 font-medium">{formatHour(bestHour.hour)}</span> may
            provide a lower-impact operating window — an estimated {improvement}% lower impact score than running now, based
            on projected temperature, water stress and renewable energy availability.
          </p>
        )}
      </div>
    </GlassCard>
  )
}
