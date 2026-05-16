export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'power-tools', label: 'Power Tools' },
  { id: 'paint', label: 'Paint & Finishes' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'plumbing', label: 'Plumbing' },
  { id: 'electrical', label: 'Electrical' },
  { id: 'materials', label: 'Materials' },
]

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price — Low' },
  { id: 'price-desc', label: 'Price — High' },
  { id: 'name', label: 'Name' },
  { id: 'rating', label: 'Rating' },
]

export function getCategoryLabel(id) {
  return PRODUCT_CATEGORIES.find((c) => c.id === id)?.label || id
}

export { SHIPPING_FREE_THRESHOLD, SHIPPING_FLAT_RATE, TAX_RATE } from '@/redux/slices/cartSlice'

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)
}

export function normalizeProduct(product) {
  return {
    ...product,
    id: product._id || product.id,
    image: product.images?.[0] || product.image,
  }
}
