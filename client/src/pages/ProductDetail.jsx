import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Minus, Plus, ArrowLeft } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { productService } from '@/services/productService'
import { ProductGallery } from '@/components/products/ProductGallery'
import { Skeleton } from '@/components/ui/skeleton'
import { addToCart } from '@/redux/slices/cartSlice'
import { useWishlist } from '@/hooks/useWishlist'
import {
  formatPrice,
  getCategoryLabel,
  normalizeProduct,
} from '@/utils/productConstants'

export default function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const normalized = product ? normalizeProduct(product) : null
  const { inWishlist, toggle } = useWishlist(product?._id)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const data = await productService.getProduct(id)
        setProduct(data.product)
      } catch (err) {
        setError(err.response?.data?.message || 'Product not found')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleAddToCart = () => {
    if (!normalized) return
    dispatch(
      addToCart({
        id: normalized.id,
        name: normalized.name,
        price: normalized.price,
        image: normalized.images?.[0],
        stock: product.stock,
        quantity,
      })
    )
  }

  if (loading) {
    return (
      <section className="px-6 pb-24 pt-28 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
          <Skeleton className="aspect-[3/4] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-28">
        <p className="font-serif text-2xl">{error || 'Not found'}</p>
        <Link
          to="/shop"
          className="editorial-link mt-8 text-[11px] uppercase tracking-[0.25em]"
        >
          Back to shop
        </Link>
      </section>
    )
  }

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-32 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <Link
          to="/shop"
          className="mb-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted transition-opacity hover:opacity-60"
        >
          <ArrowLeft className="h-4 w-4" />
          Collection
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <ProductGallery images={product.images} name={product.name} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="editorial-caption">{getCategoryLabel(product.category)}</p>
            {product.brand && (
              <p className="mt-2 text-sm text-muted">{product.brand}</p>
            )}
            <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-serif text-3xl text-accent">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice > product.price && (
                <span className="text-lg text-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-8 text-sm leading-[1.9] text-muted">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
              {product.rating > 0 && (
                <span>
                  {product.rating.toFixed(1)} · {product.numReviews} reviews
                </span>
              )}
              <span>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            {product.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-12 flex flex-col gap-6 border-t border-border pt-12 sm:flex-row sm:items-center">
              <div className="flex items-center border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-12 items-center justify-center transition-opacity hover:opacity-50"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-serif text-lg">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  className="flex h-12 w-12 items-center justify-center transition-opacity hover:opacity-50 disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock < 1}
                className="flex-1 bg-foreground py-4 text-[11px] uppercase tracking-[0.3em] text-background transition-opacity hover:opacity-85 disabled:opacity-40"
              >
                Add to bag
              </button>

              <button
                type="button"
                onClick={() => toggle(normalized)}
                className="flex h-12 w-12 items-center justify-center border border-border transition-colors hover:border-foreground"
                aria-label={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  className={`h-5 w-5 stroke-[1.25] ${inWishlist ? 'fill-accent text-accent' : ''}`}
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
