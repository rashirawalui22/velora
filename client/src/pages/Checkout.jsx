import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Lock } from 'lucide-react'
import {
  selectCartItems,
  clearCart,
} from '@/redux/slices/cartSlice'
import { selectUser } from '@/redux/slices/authSlice'
import { OrderSummary } from '@/components/orders/OrderSummary'
import { orderService } from '@/services/orderService'
import { loadRazorpayScript, openRazorpayCheckout } from '@/utils/razorpay'

const emptyAddress = {
  fullName: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  phone: '',
}

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const user = useSelector(selectUser)

  const [address, setAddress] = useState({
    ...emptyAddress,
    fullName: user?.name || '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const payload = {
        orderItems: items.map((item) => ({
          product: item.id,
          quantity: item.quantity,
        })),
        shippingAddress: address,
      }

      const { order, razorpay, demoMode } = await orderService.createOrder(payload)

      if (demoMode) {
        await orderService.demoPay(order._id)
        dispatch(clearCart())
        navigate(`/orders/${order._id}/success`)
        return
      }

      const loaded = await loadRazorpayScript()
      if (!loaded || !razorpay) {
        throw new Error('Payment gateway failed to load')
      }

      openRazorpayCheckout({
        keyId: razorpay.keyId,
        amount: razorpay.amount,
        currency: razorpay.currency,
        orderId: razorpay.orderId,
        orderNumber: order.orderNumber,
        user,
        onSuccess: async (response) => {
          try {
            await orderService.verifyPayment({
              orderId: order._id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            dispatch(clearCart())
            navigate(`/orders/${order._id}/success`)
          } catch (err) {
            setError(
              err.response?.data?.message ||
                'Payment received but verification failed. Contact support.'
            )
            setLoading(false)
          }
        },
        onDismiss: () => {
          setLoading(false)
          setError('Payment was cancelled')
        },
      })

      setLoading(false)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Checkout failed')
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-28">
        <p className="font-serif text-3xl">Nothing to checkout</p>
        <Link
          to="/shop"
          className="editorial-link mt-8 text-[11px] uppercase tracking-[0.25em]"
        >
          Browse collection
        </Link>
      </section>
    )
  }

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <Link
          to="/cart"
          className="mb-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted transition-opacity hover:opacity-60"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to bag
        </Link>

        <div className="mb-12">
          <p className="editorial-caption mb-4">Secure checkout</p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl">Checkout</h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px]">
          <form onSubmit={handlePlaceOrder} className="space-y-10">
            <fieldset>
              <legend className="editorial-caption mb-6">Delivery</legend>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label htmlFor="fullName" className="auth-label text-muted-foreground">
                    Full name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    required
                    value={address.fullName}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="auth-label text-muted-foreground">
                    Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    required
                    value={address.address}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="city" className="auth-label text-muted-foreground">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    required
                    value={address.city}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="state" className="auth-label text-muted-foreground">
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    required
                    value={address.state}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="postalCode" className="auth-label text-muted-foreground">
                    Postal code
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    required
                    value={address.postalCode}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="auth-label text-muted-foreground">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={address.phone}
                    onChange={handleChange}
                    className="mt-2 w-full border-b border-border bg-transparent py-3 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {error && (
              <p className="border-l border-accent pl-4 text-sm text-muted" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 bg-foreground py-4 text-[11px] uppercase tracking-[0.3em] text-background transition-opacity hover:opacity-85 disabled:opacity-50 md:w-auto md:px-16"
            >
              <Lock className="h-4 w-4" />
              {loading ? 'Processing…' : 'Complete payment'}
            </button>

            <p className="text-xs text-muted">
              Secured by Razorpay. Your payment information is encrypted.
            </p>
          </form>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <OrderSummary />
          </aside>
        </div>
      </div>
    </section>
  )
}
