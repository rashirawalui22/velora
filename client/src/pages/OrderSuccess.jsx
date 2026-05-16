import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { orderService } from '@/services/orderService'
import { DeliveryTimeline } from '@/components/orders/DeliveryTimeline'
import { formatPrice } from '@/utils/productConstants'
import { Skeleton } from '@/components/ui/skeleton'

export default function OrderSuccess() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService
      .getOrder(id)
      .then((data) => setOrder(data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <section className="px-6 pt-32 pb-24 md:px-10">
        <Skeleton className="mx-auto h-64 max-w-2xl w-full" />
      </section>
    )
  }

  if (!order) {
    return (
      <section className="flex min-h-[50vh] flex-col items-center justify-center px-6 pt-28">
        <p className="font-serif text-2xl">Order not found</p>
        <Link to="/orders" className="editorial-link mt-8 text-[11px] uppercase tracking-[0.25em]">
          View orders
        </Link>
      </section>
    )
  }

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-olive/30 bg-olive/10">
            <Check className="h-7 w-7 text-olive" strokeWidth={1.5} />
          </span>
          <p className="editorial-caption mb-4">Thank you</p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl">
            Order confirmed
          </h1>
          <p className="mt-4 text-sm text-muted">
            {order.orderNumber} · {formatPrice(order.totalPrice)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-16 grid gap-12 md:grid-cols-2"
        >
          <div>
            <p className="editorial-caption mb-6">Delivery to</p>
            <address className="not-italic text-sm leading-relaxed text-muted">
              <span className="block font-medium text-foreground">
                {order.shippingAddress.fullName}
              </span>
              {order.shippingAddress.address}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
              <br />
              {order.shippingAddress.phone}
            </address>

            <p className="editorial-caption mb-6 mt-12">Items</p>
            <ul className="space-y-4">
              {order.orderItems.map((item) => (
                <li key={item._id} className="flex gap-4 text-sm">
                  {item.image && (
                    <img
                      src={item.image}
                      alt=""
                      className="h-16 w-14 object-cover bg-surface"
                    />
                  )}
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-muted">
                      {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="editorial-caption mb-6">Tracking</p>
            <DeliveryTimeline
              timeline={order.deliveryTimeline}
              currentStatus={order.status}
            />
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/orders"
            className="bg-foreground px-10 py-4 text-[11px] uppercase tracking-[0.3em] text-background transition-opacity hover:opacity-85"
          >
            Order history
          </Link>
          <Link
            to="/shop"
            className="editorial-link text-[11px] uppercase tracking-[0.25em]"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  )
}
