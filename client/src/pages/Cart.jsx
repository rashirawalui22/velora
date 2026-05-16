import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartShipping,
  selectCartTax,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
} from '@/redux/slices/cartSlice'
import { selectIsAuthenticated } from '@/redux/slices/authSlice'
import { formatPrice } from '@/utils/productConstants'
import { SHIPPING_FREE_THRESHOLD } from '@/redux/slices/cartSlice'

export default function Cart() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)
  const shipping = useSelector(selectCartShipping)
  const tax = useSelector(selectCartTax)
  const total = useSelector(selectCartTotal)
  const isAuthenticated = useSelector(selectIsAuthenticated)

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }
    navigate('/checkout')
  }

  if (items.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-28">
        <p className="font-serif text-3xl">Your bag is empty</p>
        <Link
          to="/shop"
          className="editorial-link mt-8 text-[11px] uppercase tracking-[0.25em]"
        >
          Continue shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-5xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="editorial-caption mb-6">Your bag</p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </h1>
        </motion.header>

        <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <ul className="divide-y divide-border">
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-6 py-8"
              >
                <Link
                  to={`/shop/${item.id}`}
                  className="image-reveal h-28 w-24 shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-28"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link
                      to={`/shop/${item.id}`}
                      className="font-serif text-xl font-medium hover:opacity-60"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 font-serif text-accent">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-border">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          )
                        }
                        className="flex h-10 w-10 items-center justify-center text-muted hover:text-foreground"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              quantity: item.quantity + 1,
                              max: item.stock,
                            })
                          )
                        }
                        className="flex h-10 w-10 items-center justify-center text-muted hover:text-foreground"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-lg">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-border bg-surface/30 p-6 md:p-8">
              <p className="editorial-caption mb-6">Summary</p>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-serif">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping</dt>
                  <dd className="font-serif">
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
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
              {subtotal < SHIPPING_FREE_THRESHOLD && (
                <p className="mt-4 text-xs text-muted">
                  Free shipping over {formatPrice(SHIPPING_FREE_THRESHOLD)}
                </p>
              )}
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-8 w-full bg-foreground py-4 text-[11px] uppercase tracking-[0.3em] text-background transition-opacity hover:opacity-85"
              >
                {isAuthenticated ? 'Proceed to checkout' : 'Sign in to checkout'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
