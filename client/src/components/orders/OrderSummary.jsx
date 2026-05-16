import { useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartShipping,
  selectCartTax,
  selectCartTotal,
  SHIPPING_FREE_THRESHOLD,
} from '@/redux/slices/cartSlice'
import { formatPrice } from '@/utils/productConstants'

export function OrderSummary({ compact = false }) {
  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)
  const shipping = useSelector(selectCartShipping)
  const tax = useSelector(selectCartTax)
  const total = useSelector(selectCartTotal)

  if (items.length === 0) return null

  return (
    <div className={compact ? 'space-y-4' : 'border border-border bg-surface/30 p-6 md:p-8'}>
      {!compact && (
        <p className="editorial-caption mb-6">Order summary</p>
      )}

      <ul className={`space-y-4 ${compact ? '' : 'border-b border-border pb-6'}`}>
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 text-sm">
            <span className="text-muted">
              {item.name}
              <span className="text-muted-foreground"> × {item.quantity}</span>
            </span>
            <span className="shrink-0 font-serif text-foreground">
              {formatPrice(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-serif">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd className="font-serif">
            {shipping === 0 ? (
              <span className="text-olive">Complimentary</span>
            ) : (
              formatPrice(shipping)
            )}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Tax</dt>
          <dd className="font-serif">{formatPrice(tax)}</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-4">
          <dt className="text-[11px] uppercase tracking-[0.25em]">Total</dt>
          <dd className="font-serif text-xl text-accent">{formatPrice(total)}</dd>
        </div>
      </dl>

      {subtotal < SHIPPING_FREE_THRESHOLD && !compact && (
        <p className="mt-4 text-xs text-muted">
          Complimentary shipping on orders over {formatPrice(SHIPPING_FREE_THRESHOLD)}
        </p>
      )}
    </div>
  )
}
