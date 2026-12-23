import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { WATER_SOURCES } from '../../lib/waterSources'

export default function WaterSourceDonut() {
  const freshwater = WATER_SOURCES.find((s) => s.id === 'freshwater')!

  return (
    <div className="relative h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={WATER_SOURCES}
            dataKey="percent"
            nameKey="label"
            innerRadius="62%"
            outerRadius="85%"
            paddingAngle={2}
            stroke="none"
          >
            {WATER_SOURCES.map((s) => (
              <Cell key={s.id} fill={s.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }}
            formatter={(value: number) => [`${value}%`, '']}
          />
          <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 top-0 flex flex-col items-center justify-center pointer-events-none" style={{ paddingBottom: 36 }}>
        <span className="font-display text-2xl font-semibold" style={{ color: freshwater.color }}>
          {freshwater.percent}%
        </span>
        <span className="text-xs text-abyss-100/50 mt-0.5">Freshwater dependency</span>
      </div>
    </div>
  )
}
