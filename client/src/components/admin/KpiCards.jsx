import { motion } from 'framer-motion'
import { DollarSign, ShoppingBag, Users, AlertTriangle } from 'lucide-react'
import { formatPrice } from '@/utils/productConstants'
import { cn } from '@/utils/cn'

function KpiCard({ label, value, sub, change, icon: Icon, delay = 0 }) {
  const positive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="border border-border bg-surface/30 p-6 md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
            {label}
          </p>
          <p className="mt-3 font-serif text-3xl font-medium md:text-4xl">
            {value}
          </p>
          {sub && (
            <p className="mt-2 text-xs text-muted-foreground">{sub}</p>
          )}
        </div>
        <Icon className="h-5 w-5 shrink-0 text-accent stroke-[1.25]" />
      </div>
      {change !== undefined && change !== null && (
        <p
          className={cn(
            'mt-4 text-[10px] uppercase tracking-[0.2em]',
            positive ? 'text-olive' : 'text-accent'
          )}
        >
          {positive ? '+' : ''}
          {change}% vs prior 30 days
        </p>
      )}
    </motion.div>
  )
}

export function KpiCards({ kpis }) {
  if (!kpis) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        label="Revenue (30d)"
        value={formatPrice(kpis.revenue30)}
        sub={`${formatPrice(kpis.totalRevenue)} lifetime`}
        change={kpis.revenueChange}
        icon={DollarSign}
        delay={0}
      />
      <KpiCard
        label="Orders (30d)"
        value={kpis.orders30}
        sub={`${kpis.totalOrders} paid total`}
        change={kpis.ordersChange}
        icon={ShoppingBag}
        delay={0.06}
      />
      <KpiCard
        label="Members"
        value={kpis.totalUsers}
        sub={`${kpis.newUsers30} joined this month`}
        change={kpis.usersChange}
        icon={Users}
        delay={0.12}
      />
      <KpiCard
        label="Low stock"
        value={kpis.lowStockCount}
        sub={`${kpis.pendingOrders} awaiting payment`}
        icon={AlertTriangle}
        delay={0.18}
      />
    </div>
  )
}
