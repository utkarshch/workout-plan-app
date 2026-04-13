import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts'

// Projected body transformation data points (illustrative)
const DATA = [
  { month: 'Apr', weight: 82, bodyFat: 22 },
  { month: 'May', weight: 81.5, bodyFat: 21.5 },
  { month: 'Jun', weight: 81, bodyFat: 20.5 },
  { month: 'Jul', weight: 80, bodyFat: 19.5 },
  { month: 'Aug', weight: 78.5, bodyFat: 18 },
  { month: 'Sep', weight: 77.5, bodyFat: 17 },
  { month: 'Oct', weight: 76, bodyFat: 16 },
  { month: 'Nov', weight: 75, bodyFat: 15 },
  { month: 'Dec', weight: 74.5, bodyFat: 14.5 },
  { month: 'Jan', weight: 74, bodyFat: 14 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a2235] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs font-semibold text-white mb-1.5">{label} 2026</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-gray-400">{p.name === 'weight' ? 'Weight' : 'Body Fat'}:</span>
            <span className="text-white font-medium">
              {p.value}{p.name === 'weight' ? ' kg' : '%'}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function TransformationChart() {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-white">Projected Transformation Curve</h3>
        <span className="text-xs text-gray-600 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]">
          Illustrative
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-4">Body weight (kg) and body fat % projection over 9 months</p>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="fatGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              x="Apr"
              stroke="rgba(255,255,255,0.15)"
              strokeDasharray="3 3"
              label={{ value: 'Start', fill: '#6B7280', fontSize: 10 }}
            />
            <Area
              type="monotone"
              dataKey="weight"
              stroke="#3B82F6"
              strokeWidth={2}
              fill="url(#weightGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#3B82F6', stroke: '#0A0E1A', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="bodyFat"
              stroke="#F97316"
              strokeWidth={2}
              fill="url(#fatGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#F97316', stroke: '#0A0E1A', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-5 mt-3">
        {[
          { color: '#3B82F6', label: 'Body Weight (kg)' },
          { color: '#F97316', label: 'Body Fat %' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 rounded-full" style={{ backgroundColor: l.color }} />
            <span className="text-[11px] text-gray-500">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
