import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { productService } from '@/services/productService'
import { ProductCard } from '@/components/products/ProductCard'
import { EDITORIAL_PRODUCTS } from '@/utils/constants'
import { normalizeProduct } from '@/utils/productConstants'

export function ProductsShowcase() {
  const [products, setProducts] = useState([])
  const [useFallback, setUseFallback] = useState(false)

  useEffect(() => {
    productService
      .getProducts({ featured: true, limit: 4 })
      .then((data) => {
        if (data.products?.length > 0) {
          setProducts(data.products)
        } else {
          setUseFallback(true)
        }
      })
      .catch(() => setUseFallback(true))
  }, [])

  const fallbackItems = EDITORIAL_PRODUCTS.map((p, i) => ({
    ...normalizeProduct({
      _id: String(p.id),
      name: p.name,
      category: p.subtitle?.toLowerCase().replace(/\s+/g, '-') || 'materials',
      price: p.price,
      images: [p.image],
      featured: true,
    }),
    span: p.span,
    index: i,
  }))

  const showFallback = useFallback && products.length === 0

  return (
    <section className="border-t border-border bg-background py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start"
          >
            <p className="editorial-caption mb-6">The Collection</p>
            <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Objects of
              <br />
              <span className="italic font-normal">intention</span>
            </h2>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted">
              Each piece selected for material honesty, lasting craft, and the
              quiet confidence of a well-made home.
            </p>
            <Link
              to="/shop"
              className="editorial-link mt-12 inline-block text-[11px] uppercase tracking-[0.25em]"
            >
              View all pieces
            </Link>
          </motion.div>

          {showFallback ? (
            <div className="grid grid-cols-12 gap-4 md:gap-5 lg:col-span-8">
              {fallbackItems.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={item.span}
                >
                  <ProductCard product={item} index={item.index} />
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {products.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
