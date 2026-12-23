import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { AnalyticsPoint } from '../../lib/analytics'

export default function ComputeUtilizationChart({ data }: { data: AnalyticsPoint[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="computeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5EEAD4" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#5EEAD4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
          <YAxis domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 10 }} axisLine={false} tickLine={false} width={32} />
          <Tooltip
            contentStyle={{ background: '#0D1F35', border: '1px solid rgba(94,234,212,0.2)', borderRadius: 8, fontSize: 12 }}
            formatter={(value: number) => [`${value}%`, 'Utilization']}
          />
          <Area type="monotone" dataKey="computeUtilization" stroke="#5EEAD4" strokeWidth={2} fill="url(#computeFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
