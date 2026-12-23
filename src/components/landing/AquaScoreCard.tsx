import { AQUA_SCORE_FACTORS, getAquaScore } from '../../lib/aquaScore'
import GlassCard from '../common/GlassCard'
import Gauge from '../common/Gauge'
import ProgressBar from '../common/ProgressBar'
import EstimateBadge from '../common/EstimateBadge'

export default function AquaScoreCard() {
  const score = getAquaScore()

  return (
    <GlassCard className="p-6 lg:p-7" strong glow>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="font-display text-lg font-medium">Aqua Score</h3>
        <EstimateBadge label="Simulated org score" />
      </div>

      <div className="mt-6 flex flex-col items-center">
        <Gauge percent={score} valueLabel={`${score}`} label="Aqua Score out of 100" size={140} />
      </div>

      <div className="mt-6 space-y-3.5">
        {AQUA_SCORE_FACTORS.map((f) => (
          <div key={f.label}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-abyss-100/70">{f.label}</span>
              <span className="text-abyss-100/50">{f.score}</span>
            </div>
            <ProgressBar percent={f.score} height={6} />
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
