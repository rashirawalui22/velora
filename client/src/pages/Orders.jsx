import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { orderService } from '@/services/orderService'
import { formatPrice } from '@/utils/productConstants'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/utils/cn'

const STATUS_STYLE = {
  pending: 'text-muted-foreground',
  processing: 'text-accent',
  shipped: 'text-olive',
  delivered: 'text-foreground',
  cancelled: 'text-muted line-through',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService
      .getMyOrders()
      .then((data) => setOrders(data.orders))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-3xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="editorial-caption mb-6">Account</p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl">Orders</h1>
          <p className="mt-4 text-sm text-muted">
            Your complete order history and delivery status.
          </p>
        </motion.header>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 w-full" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl text-foreground">No orders yet</p>
            <Link
              to="/shop"
              className="editorial-link mt-8 inline-block text-[11px] uppercase tracking-[0.25em]"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {orders.map((order, i) => (
              <motion.li
                key={order._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={
                    order.isPaid
                      ? `/orders/${order._id}/success`
                      : `/checkout`
                  }
                  className="group flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-serif text-xl font-medium transition-opacity group-hover:opacity-60">
                      {order.orderNumber}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                      {' · '}
                      {order.orderItems.length}{' '}
                      {order.orderItems.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                  <div className="flex items-center gap-6 sm:text-right">
                    <span
                      className={cn(
                        'text-[10px] uppercase tracking-[0.3em]',
                        STATUS_STYLE[order.status]
                      )}
                    >
                      {order.status}
                    </span>
                    <span className="font-serif text-lg text-accent">
                      {formatPrice(order.totalPrice)}
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
