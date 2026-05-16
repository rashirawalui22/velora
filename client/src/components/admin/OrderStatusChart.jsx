import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const STATUS_LABELS = {
  pending: 'Pending',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="border border-border bg-background px-3 py-2 text-sm shadow-editorial">
      <p className="font-serif">{payload[0].payload.label}</p>
      <p className="text-xs text-muted">{payload[0].value} orders</p>
    </div>
  )
}

export function OrderStatusChart({ data = [] }) {
  const formatted = data.map((d) => ({
    ...d,
    label: STATUS_LABELS[d.status] || d.status,
  }))

  return (
    <div className="border border-border bg-surface/20 p-6 md:p-8">
      <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
        Fulfillment
      </p>
      <h3 className="mt-2 font-serif text-2xl font-medium">Order pipeline</h3>

      <div className="mt-8 h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formatted} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <XAxis
              dataKey="label"
              tick={{ fontSize: 9, fill: '#A5A58D' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 10, fill: '#A5A58D' }}
              axisLine={false}
              tickLine={false}
              width={32}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(176,137,104,0.08)' }} />
            <Bar dataKey="count" fill="#B08968" radius={0} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
