import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { formatPrice } from '@/utils/productConstants'

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="border border-border bg-background px-4 py-3 shadow-editorial">
      <p className="text-[10px] uppercase tracking-[0.25em] text-muted">{label}</p>
      <p className="mt-1 font-serif text-lg">
        {formatPrice(payload[0]?.value || 0)}
      </p>
      {payload[1] && (
        <p className="mt-0.5 text-xs text-muted">
          {payload[1].value} orders
        </p>
      )}
    </div>
  )
}

export function RevenueChart({ data = [] }) {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
  }))

  return (
    <div className="border border-border bg-surface/20 p-6 md:p-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
            Revenue
          </p>
          <h3 className="mt-2 font-serif text-2xl font-medium">
            Last 30 days
          </h3>
        </div>
        <p className="text-xs text-muted-foreground">Paid orders only</p>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formatted} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B08968" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#B08968" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(27,27,27,0.06)"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: '#A5A58D' }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#A5A58D' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
              width={48}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#B08968"
              strokeWidth={1.5}
              fill="url(#revenueFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
