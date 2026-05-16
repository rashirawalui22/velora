import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { orderService } from '@/services/orderService'
import { formatPrice } from '@/utils/productConstants'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/utils/cn'

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

export function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')
  const [updating, setUpdating] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const data = await orderService.getAllOrders()
      setOrders(data.orders)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId)
    try {
      await orderService.updateOrderStatus(orderId, status)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed')
    } finally {
      setUpdating(null)
    }
  }

  const filtered =
    filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="mb-10">
        <p className="editorial-caption">Fulfillment</p>
        <h1 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
          Orders
        </h1>
        <p className="mt-3 max-w-lg text-sm text-muted">
          Review payments, update fulfillment status, and track delivery timelines.
        </p>
      </header>

      {error && (
        <p className="mb-6 border-l border-accent pl-4 text-sm text-muted">{error}</p>
      )}

      <div className="mb-8 flex flex-wrap gap-2">
        {['all', ...STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={cn(
              'px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors',
              filter === s
                ? 'bg-foreground text-background'
                : 'border border-border text-muted hover:text-foreground'
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <div className="overflow-x-auto border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface/40 text-[10px] uppercase tracking-[0.2em] text-muted">
                <th className="px-5 py-4">Order</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Paid</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order._id} className="border-b border-border/50">
                  <td className="px-5 py-4 font-medium">{order.orderNumber}</td>
                  <td className="px-5 py-4">
                    <p>{order.user?.name}</p>
                    <p className="text-xs text-muted">{order.user?.email}</p>
                  </td>
                  <td className="px-5 py-4 font-serif">
                    {formatPrice(order.totalPrice)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'text-[10px] uppercase tracking-[0.2em]',
                        order.isPaid ? 'text-olive' : 'text-muted'
                      )}
                    >
                      {order.isPaid ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={order.status}
                      disabled={!order.isPaid || updating === order._id}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="border border-border bg-transparent px-2 py-1.5 text-xs uppercase tracking-wider focus:outline-none disabled:opacity-40"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="px-5 py-12 text-center text-sm text-muted">
              No orders match this filter.
            </p>
          )}
        </div>
      )}
    </motion.div>
  )
}
