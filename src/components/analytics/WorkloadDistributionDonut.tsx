import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { WORKLOAD_DISTRIBUTION } from '../../lib/analytics'

export default function WorkloadDistributionDonut() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={WORKLOAD_DISTRIBUTION} dataKey="percent" nameKey="label" innerRadius="55%" outerRadius="82%" paddingAngle={2} stroke="none">
            {WORKLOAD_DISTRIBUTION.map((s) => (
              <Cell key={s.type} fill={s.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }}
            formatter={(value: number) => [`${value}%`, '']}
          />
          <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
