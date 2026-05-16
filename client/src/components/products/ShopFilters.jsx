import { Search } from 'lucide-react'
import { PRODUCT_CATEGORIES, SORT_OPTIONS } from '@/utils/productConstants'
import { cn } from '@/utils/cn'

export function ShopFilters({ filters, onChange }) {
  const update = (key, value) => {
    onChange({ ...filters, [key]: value, page: 1 })
  }

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted stroke-[1.25]" />
        <input
          type="search"
          placeholder="Search collection…"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          className="w-full border-0 border-b border-border bg-transparent py-3 pl-8 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none transition-colors"
        />
      </div>

      <div>
        <p className="editorial-caption mb-4">Category</p>
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {PRODUCT_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <button
                type="button"
                onClick={() => update('category', cat.id)}
                className={cn(
                  'px-3 py-2 text-left text-[11px] uppercase tracking-[0.2em] transition-all duration-300',
                  filters.category === cat.id
                    ? 'text-foreground underline underline-offset-4'
                    : 'text-muted hover:text-foreground'
                )}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="editorial-caption mb-4">Price</p>
        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={filters.minPrice}
            onChange={(e) => update('minPrice', e.target.value)}
            className="w-full border-b border-border bg-transparent py-2 text-sm focus:border-foreground focus:outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => update('maxPrice', e.target.value)}
            className="w-full border-b border-border bg-transparent py-2 text-sm focus:border-foreground focus:outline-none"
          />
        </div>
      </div>

      <div>
        <p className="editorial-caption mb-4">Sort</p>
        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
          className="w-full cursor-pointer border-b border-border bg-transparent py-2 text-[11px] uppercase tracking-[0.2em] text-foreground focus:border-foreground focus:outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
