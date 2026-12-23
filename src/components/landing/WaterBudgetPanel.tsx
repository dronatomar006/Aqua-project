import { BarChart, Bar, XAxis, YAxis, ReferenceLine, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { AlertTriangle } from 'lucide-react'
import { DAILY_USAGE_LITERS, BUDGET_RECOMMENDATIONS, getWaterBudgetSummary } from '../../lib/waterBudget'
import GlassCard from '../common/GlassCard'
import Gauge from '../common/Gauge'
import EstimateBadge from '../common/EstimateBadge'

const RISK_STYLES: Record<string, string> = {
  Low: 'text-aqua-400 bg-aqua-500/10 border-aqua-500/30',
  Moderate: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  High: 'text-coral-400 bg-coral-400/10 border-coral-400/30',
}

function liters(n: number) {
  return `${Math.round(n).toLocaleString()} L`
}

export default function WaterBudgetPanel() {
  const summary = getWaterBudgetSummary()
  const data = DAILY_USAGE_LITERS.map((amount, i) => ({ day: `D${i + 1}`, liters: amount }))

  return (
    <GlassCard className="p-6 lg:p-7" strong>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="font-display text-lg font-medium">Monthly water budget</h3>
        <EstimateBadge label="Simulated org data" />
      </div>

      <div className="mt-6 grid sm:grid-cols-[auto_1fr] gap-6 items-center">
        <Gauge
          percent={Math.min(100, summary.percentUsed)}
          valueLabel={`${Math.round(summary.percentUsed)}%`}
          label="Of monthly budget used so far"
          colorClassName={summary.risk === 'High' ? 'stroke-coral-400' : summary.risk === 'Moderate' ? 'stroke-amber-400' : 'stroke-aqua-500'}
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-abyss-100/50">Monthly budget</p>
            <p className="font-display text-base font-semibold mt-0.5">{liters(summary.monthlyBudgetLiters)}</p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-abyss-100/50">Current usage</p>
            <p className="font-display text-base font-semibold mt-0.5">{liters(summary.currentUsageLiters)}</p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-abyss-100/50">Remaining budget</p>
            <p className="font-display text-base font-semibold mt-0.5">{liters(summary.remainingLiters)}</p>
          </div>
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs text-abyss-100/50">Projected usage</p>
            <p className="font-display text-base font-semibold mt-0.5">{liters(summary.projectedUsageLiters)}</p>
          </div>
        </div>
      </div>

      <div className={`mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${RISK_STYLES[summary.risk]}`}>
        <AlertTriangle size={14} /> Budget risk: {summary.risk}
      </div>

      <div className="mt-6 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} axisLine={false} tickLine={false} width={40} />
            <Tooltip
              contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }}
              formatter={(value: number) => [liters(value), 'Usage']}
            />
            <ReferenceLine y={summary.dailyBudgetPace} stroke="#F5B342" strokeDasharray="4 3" />
            <Bar dataKey="liters" fill="#22D3EE" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-abyss-100/40 -mt-1">Dashed line marks the daily pace needed to stay within budget.</p>

      {summary.risk !== 'Low' && (
        <div className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/5 p-4">
          <p className="text-sm text-amber-300 font-medium mb-2">Recommended actions</p>
          <ul className="space-y-1.5 text-sm text-abyss-100/70">
            {BUDGET_RECOMMENDATIONS.map((r) => (
              <li key={r} className="flex gap-2">
                <span className="text-amber-400">•</span> {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </GlassCard>
  )
}
