import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectWishlistIds,
  selectWishlistItems,
  setWishlistItems,
} from '@/redux/slices/wishlistSlice'
import { productService } from '@/services/productService'
import { ProductCard } from '@/components/products/ProductCard'
import { normalizeProduct } from '@/utils/productConstants'
import { Skeleton } from '@/components/ui/skeleton'

export default function Wishlist() {
  const dispatch = useDispatch()
  const ids = useSelector(selectWishlistIds)
  const items = useSelector(selectWishlistItems)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadMissing() {
      if (ids.length === 0) return
      const loadedIds = new Set(items.map((i) => i.id))
      const missing = ids.filter((id) => !loadedIds.has(id))
      if (missing.length === 0) return

      setLoading(true)
      try {
        const data = await productService.getProducts({ ids: missing.join(',') })
        const merged = [
          ...items,
          ...data.products.map(normalizeProduct),
        ]
        const unique = merged.filter(
          (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i
        )
        dispatch(setWishlistItems(unique))
      } catch {
        /* keep partial list */
      } finally {
        setLoading(false)
      }
    }
    loadMissing()
  }, [ids, items, dispatch])

  const displayItems =
    items.length > 0
      ? items.filter((i) => ids.includes(i.id))
      : []

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="editorial-caption mb-6">Saved</p>
          <h1 className="font-serif text-4xl font-medium md:text-5xl">Wishlist</h1>
          <p className="mt-4 text-sm text-muted">
            {ids.length} {ids.length === 1 ? 'piece' : 'pieces'} saved for later.
          </p>
        </motion.header>

        {ids.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-foreground">Your wishlist is empty</p>
            <Link
              to="/shop"
              className="editorial-link mt-8 inline-block text-[11px] uppercase tracking-[0.25em]"
            >
              Explore collection
            </Link>
          </div>
        ) : loading && displayItems.length === 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="aspect-[3/4] w-full" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {displayItems.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
