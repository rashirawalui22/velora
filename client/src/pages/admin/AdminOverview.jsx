import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { adminService } from '@/services/adminService'
import { KpiCards } from '@/components/admin/KpiCards'
import { RevenueChart } from '@/components/admin/RevenueChart'
import { OrderStatusChart } from '@/components/admin/OrderStatusChart'
import { RecentOrders } from '@/components/admin/RecentOrders'
import { TopProducts } from '@/components/admin/TopProducts'
import { Skeleton } from '@/components/ui/skeleton'

export default function AdminOverview() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    adminService
      .getAnalytics()
      .then((res) => setData(res.analytics))
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load analytics')
      )
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-24 w-full max-w-md" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <p className="border-l border-accent pl-4 text-sm text-muted">{error}</p>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10"
    >
      <header>
        <p className="editorial-caption">Overview</p>
        <h1 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
          Good morning,
          <br />
          <em className="font-normal italic">here is the pulse.</em>
        </h1>
      </header>

      <KpiCards kpis={data?.kpis} />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart data={data?.revenueChart} />
        </div>
        <OrderStatusChart data={data?.orderStatus} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentOrders orders={data?.recentOrders} />
        <TopProducts products={data?.topProducts} />
      </div>
    </motion.div>
  )
}
