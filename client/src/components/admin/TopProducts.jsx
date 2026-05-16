import { formatPrice } from '@/utils/productConstants'

export function TopProducts({ products = [] }) {
  return (
    <div className="border border-border bg-surface/20 p-6 md:p-8">
      <p className="text-[10px] uppercase tracking-[0.35em] text-muted">
        Catalog
      </p>
      <h3 className="mt-2 font-serif text-2xl font-medium">Top sellers</h3>

      <ol className="mt-8 space-y-5">
        {products.length === 0 ? (
          <li className="text-sm text-muted">No sales data yet.</li>
        ) : (
          products.map((p, i) => (
            <li key={p._id} className="flex items-start gap-4">
              <span className="font-serif text-lg text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {p.sold} sold · {formatPrice(p.revenue)}
                </p>
              </div>
            </li>
          ))
        )}
      </ol>
    </div>
  )
}
