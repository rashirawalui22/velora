export const SHIPPING_FREE_THRESHOLD = 200
export const SHIPPING_FLAT_RATE = 15
export const TAX_RATE = 0.08

export function calculateOrderPricing(items) {
  const itemsPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shippingPrice =
    itemsPrice >= SHIPPING_FREE_THRESHOLD ? 0 : SHIPPING_FLAT_RATE
  const taxPrice = Math.round(itemsPrice * TAX_RATE * 100) / 100
  const totalPrice =
    Math.round((itemsPrice + shippingPrice + taxPrice) * 100) / 100

  return { itemsPrice, shippingPrice, taxPrice, totalPrice }
}
