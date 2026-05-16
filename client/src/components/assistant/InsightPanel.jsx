import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Hammer, DollarSign, ListOrdered, Package } from 'lucide-react'
import { formatPrice } from '@/utils/productConstants'
import { cn } from '@/utils/cn'

export function InsightPanel({ insights, onSuggestionClick, loading }) {
  const hasContent =
    insights &&
    (insights.budget?.total > 0 ||
      insights.tools?.length > 0 ||
      insights.steps?.length > 0 ||
      insights.products?.length > 0)

  return (
    <aside className="flex h-full flex-col border-r border-border bg-surface/40">
      <div className="border-b border-border px-6 py-8 md:px-8">
        <p className="editorial-caption">Studio</p>
        <h2 className="mt-2 font-serif text-2xl font-medium leading-tight md:text-3xl">
          Your plan,
          <br />
          <em className="font-normal italic">composed</em>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
        <AnimatePresence mode="wait">
          {!hasContent && !loading ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm leading-relaxed text-muted"
            >
              Share your vision — room, style, and budget — and I will return a
              phased plan, tool list, and curated materials.
            </motion.p>
          ) : loading && !hasContent ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="h-4 w-24 animate-pulse bg-muted-soft" />
              <div className="h-20 animate-pulse bg-muted-soft" />
              <div className="h-32 animate-pulse bg-muted-soft" />
            </motion.div>
          ) : (
            <motion.div
              key="insights"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-10"
            >
              {insights.budget?.total > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-accent stroke-[1.25]" />
                    <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
                      Estimate
                    </p>
                  </div>
                  <p className="font-serif text-3xl text-foreground">
                    {formatPrice(insights.budget.total)}
                  </p>
                  {insights.budget.breakdown?.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-border pt-4">
                      {insights.budget.breakdown.map((line, i) => (
                        <li
                          key={i}
                          className="flex justify-between text-xs text-muted"
                        >
                          <span>{line.label}</span>
                          <span className="font-serif text-foreground">
                            {formatPrice(line.amount)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {insights.tools?.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Hammer className="h-4 w-4 text-accent stroke-[1.25]" />
                    <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
                      Tools & materials
                    </p>
                  </div>
                  <ul className="space-y-3">
                    {insights.tools.map((tool, i) => (
                      <li
                        key={i}
                        className="border-l border-border pl-4 text-sm"
                      >
                        <p className="font-medium text-foreground">{tool.name}</p>
                        <p className="mt-0.5 text-xs text-muted">{tool.purpose}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {insights.steps?.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <ListOrdered className="h-4 w-4 text-accent stroke-[1.25]" />
                    <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
                      Phased plan
                    </p>
                  </div>
                  <ol className="space-y-4">
                    {insights.steps.map((step, i) => (
                      <li key={i} className="relative pl-6">
                        <span className="absolute left-0 top-1 font-serif text-sm text-accent">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm font-medium text-foreground">
                          {step.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {step.description}
                        </p>
                        {step.phase && (
                          <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                            {step.phase}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {insights.products?.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Package className="h-4 w-4 text-accent stroke-[1.25]" />
                    <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
                      From our collection
                    </p>
                  </div>
                  <ul className="space-y-4">
                    {insights.products.map((product) => (
                      <li key={product._id}>
                        <Link
                          to={`/shop/${product._id}`}
                          className="group flex gap-3"
                        >
                          {product.images?.[0] && (
                            <div className="image-reveal h-16 w-14 shrink-0 overflow-hidden bg-background">
                              <img
                                src={product.images[0]}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium transition-opacity group-hover:opacity-60">
                              {product.name}
                            </p>
                            <p className="font-serif text-sm text-accent">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {insights.suggestions?.length > 0 && onSuggestionClick && (
                <section>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-muted">
                    Continue
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {insights.suggestions.map((s, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => onSuggestionClick(s)}
                        className={cn(
                          'border border-border px-3 py-2 text-left text-[10px] leading-snug tracking-wide text-muted transition-colors hover:border-foreground/30 hover:text-foreground'
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  )
}
