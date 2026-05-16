import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import {
  formatPrice,
  getCategoryLabel,
  normalizeProduct,
} from '@/utils/productConstants'
import { useWishlist } from '@/hooks/useWishlist'
import { cn } from '@/utils/cn'

export function ProductCard({ product, index = 0, className }) {
  const normalized = normalizeProduct(product)
  const { inWishlist, toggle } = useWishlist(normalized.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn('group', className)}
    >
      <Link to={`/shop/${normalized.id}`} className="block">
        <div className="image-reveal relative aspect-[3/4] overflow-hidden bg-surface">
          <img
            src={normalized.image}
            alt={normalized.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          {normalized.compareAtPrice > normalized.price && (
            <span className="absolute left-4 top-4 bg-background/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-foreground">
              Sale
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggle(normalized)
            }}
            className={cn(
              'absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all duration-300 hover:bg-background',
              inWishlist && 'text-accent'
            )}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={cn('h-4 w-4 stroke-[1.25]', inWishlist && 'fill-accent')}
            />
          </button>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="editorial-caption mb-1">
              {getCategoryLabel(normalized.category)}
            </p>
            <h3 className="font-serif text-xl font-medium text-foreground transition-opacity group-hover:opacity-60 md:text-2xl">
              {normalized.name}
            </h3>
          </div>
          <div className="text-right">
            <span className="font-serif text-lg text-accent">
              {formatPrice(normalized.price)}
            </span>
            {normalized.compareAtPrice > normalized.price && (
              <span className="mt-1 block text-xs text-muted line-through">
                {formatPrice(normalized.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
