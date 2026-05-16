import { Link } from 'react-router-dom'
import { formatPrice } from '@/utils/productConstants'
import { cn } from '@/utils/cn'

const STATUS_STYLES = {
  pending: 'text-muted',
  processing: 'text-accent',
  shipped: 'text-olive',
  delivered: 'text-foreground',
  cancelled: 'text-muted line-through',
}

export function RecentOrders({ orders = [] }) {
  return (
    <div className="border border-border bg-surface/20 p-6 md:p-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
            Activity
          </p>
          <h3 className="mt-2 font-serif text-2xl font-medium">Recent orders</h3>
        </div>
        <Link
          to="/admin/orders"
          className="text-[10px] uppercase tracking-[0.25em] text-muted transition-opacity hover:opacity-60"
        >
          View all
        </Link>
      </div>

      <ul className="divide-y divide-border">
        {orders.length === 0 ? (
          <li className="py-8 text-sm text-muted">No orders yet.</li>
        ) : (
          orders.map((order) => (
            <li key={order._id} className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{order.orderNumber}</p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {order.user?.name || 'Guest'} · {order.orderItems?.length || 0} items
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-serif text-sm">{formatPrice(order.totalPrice)}</p>
                <p
                  className={cn(
                    'mt-0.5 text-[10px] uppercase tracking-[0.2em]',
                    STATUS_STYLES[order.status] || 'text-muted'
                  )}
                >
                  {order.isPaid ? order.status : 'unpaid'}
                </p>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
