import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'
import type { HourlyCondition } from '../../lib/scheduling'
import { formatHour } from '../../lib/scheduling'

export default function ConditionsChart({
  conditions,
  currentHour,
  bestHour,
}: {
  conditions: HourlyCondition[]
  currentHour: number
  bestHour: number
}) {
  const data = conditions.map((c) => ({
    label: formatHour(c.hour),
    hour: c.hour,
    'Impact score': Math.round(c.impactScore),
    'Water stress': c.waterStress,
    'Renewable %': c.renewablePercent,
  }))

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
          <Tooltip
            contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
          />
          <ReferenceLine x={formatHour(currentHour)} stroke="#F5B342" strokeDasharray="4 3" label={{ value: 'Now', fill: '#F5B342', fontSize: 11, position: 'top' }} />
          <ReferenceLine x={formatHour(bestHour)} stroke="#5EEAD4" strokeDasharray="4 3" label={{ value: 'Best window', fill: '#5EEAD4', fontSize: 11, position: 'top' }} />
          <Line type="monotone" dataKey="Impact score" stroke="#22D3EE" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="Water stress" stroke="#F0725E" strokeWidth={1.5} dot={false} strokeOpacity={0.6} />
          <Line type="monotone" dataKey="Renewable %" stroke="#5EEAD4" strokeWidth={1.5} dot={false} strokeOpacity={0.6} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
