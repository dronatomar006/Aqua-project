import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, ResponsiveContainer, Tooltip } from 'recharts'
import { COOLING_METHODS } from '../../lib/cooling'

const COLORS = ['#94A3B8', '#F0725E', '#22D3EE', '#5EEAD4']

export default function CoolingComparisonChart() {
  const metrics: { key: string; label: string }[] = [
    { key: 'waterEfficiency', label: 'Water efficiency' },
    { key: 'energyEfficiency', label: 'Energy efficiency' },
    { key: 'coolingEfficiency', label: 'Cooling efficiency' },
  ]

  const data = metrics.map(({ key, label }) => {
    const row: Record<string, string | number> = { metric: label }
    COOLING_METHODS.forEach((m) => {
      row[m.name] =
        key === 'waterEfficiency' ? 100 - m.waterImpact : key === 'energyEfficiency' ? 100 - m.energyImpact : m.coolingEfficiency
    })
    return row
  })

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
          {COOLING_METHODS.map((m, i) => (
            <Radar key={m.id} name={m.name} dataKey={m.name} stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.15} strokeWidth={2} />
          ))}
          <Legend wrapperStyle={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }} />
          <Tooltip contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
