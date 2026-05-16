import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productService } from '@/services/productService'
import { ProductCard } from '@/components/products/ProductCard'
import { ShopFilters } from '@/components/products/ShopFilters'
import { Skeleton } from '@/components/ui/skeleton'

const defaultFilters = {
  search: '',
  category: 'all',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
  page: 1,
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [meta, setMeta] = useState({ total: 0, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
    ...defaultFilters,
    category: searchParams.get('category') || 'all',
    search: searchParams.get('search') || '',
  })

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        page: filters.page,
        limit: 12,
        sort: filters.sort,
      }
      if (filters.category !== 'all') params.category = filters.category
      if (filters.search.trim()) params.search = filters.search.trim()
      if (filters.minPrice) params.minPrice = filters.minPrice
      if (filters.maxPrice) params.maxPrice = filters.maxPrice

      const data = await productService.getProducts(params)
      setProducts(data.products)
      setMeta({ total: data.total, pages: data.pages })
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load collection')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 300)
    return () => clearTimeout(timer)
  }, [fetchProducts])

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.category !== 'all') params.set('category', filters.category)
    if (filters.search) params.set('search', filters.search)
    setSearchParams(params, { replace: true })
  }, [filters.category, filters.search, setSearchParams])

  return (
    <section className="px-6 pb-24 pt-28 md:px-10 md:pt-36 lg:px-14 lg:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <p className="editorial-caption mb-6">The Collection</p>
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl">
            Shop
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
            Curated tools, materials, and objects for homes built with intention.
          </p>
        </motion.header>

        <div className="grid gap-12 lg:grid-cols-[220px_1fr] xl:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <ShopFilters filters={filters} onChange={setFilters} />
          </aside>

          <div>
            <p className="mb-8 text-[11px] uppercase tracking-[0.25em] text-muted">
              {loading ? 'Loading…' : `${meta.total} pieces`}
            </p>

            {error && (
              <p className="border-l border-accent pl-4 text-sm text-muted">{error}</p>
            )}

            {loading ? (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i}>
                    <Skeleton className="aspect-[3/4] w-full rounded-none" />
                    <Skeleton className="mt-4 h-4 w-1/3" />
                    <Skeleton className="mt-2 h-6 w-2/3" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="py-24 text-center">
                <p className="font-serif text-2xl text-foreground">No pieces found</p>
                <p className="mt-2 text-sm text-muted">Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </div>
            )}

            {meta.pages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-6">
                <button
                  type="button"
                  disabled={filters.page <= 1}
                  onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
                  className="text-[11px] uppercase tracking-[0.25em] disabled:opacity-30 transition-opacity hover:opacity-60"
                >
                  Previous
                </button>
                <span className="font-serif text-sm text-muted">
                  {filters.page} / {meta.pages}
                </span>
                <button
                  type="button"
                  disabled={filters.page >= meta.pages}
                  onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
                  className="text-[11px] uppercase tracking-[0.25em] disabled:opacity-30 transition-opacity hover:opacity-60"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
