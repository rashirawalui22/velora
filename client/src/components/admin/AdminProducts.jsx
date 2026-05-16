import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { productService } from '@/services/productService'
import { PRODUCT_CATEGORIES, formatPrice } from '@/utils/productConstants'
import { Skeleton } from '@/components/ui/skeleton'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  compareAtPrice: '',
  category: 'power-tools',
  brand: '',
  images: '',
  stock: '',
  featured: false,
}

export function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const loadProducts = async () => {
    setLoading(true)
    try {
      const data = await productService.getProducts({ limit: 48 })
      setProducts(data.products)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const openCreate = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
    setError(null)
  }

  const openEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : '',
      category: product.category,
      brand: product.brand || '',
      images: (product.images || []).join('\n'),
      stock: String(product.stock),
      featured: product.featured,
    })
    setEditingId(product._id)
    setShowForm(true)
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      category: form.category,
      brand: form.brand.trim(),
      images: form.images
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      stock: Number(form.stock),
      featured: form.featured,
    }

    try {
      if (editingId) {
        await productService.updateProduct(editingId, payload)
      } else {
        await productService.createProduct(payload)
      }
      setShowForm(false)
      setForm(emptyForm)
      setEditingId(null)
      await loadProducts()
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this product?')) return
    try {
      await productService.deleteProduct(id)
      await loadProducts()
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="editorial-caption">Inventory</p>
          <h1 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
            Products
          </h1>
          <p className="mt-3 max-w-lg text-sm text-muted">
            Manage catalog, stock levels, and featured items.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 border border-foreground px-4 py-2 text-[10px] uppercase tracking-[0.25em] transition-opacity hover:opacity-60"
        >
          <Plus className="h-4 w-4" />
          Add product
        </button>
      </header>

      {error && (
        <p className="mb-6 border-l border-accent pl-4 text-sm text-muted">{error}</p>
      )}

      {showForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          onSubmit={handleSubmit}
          className="mb-12 space-y-6 border border-border bg-surface/50 p-6 md:p-8"
        >
          <h3 className="font-serif text-xl">
            {editingId ? 'Edit product' : 'New product'}
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="auth-label text-muted-foreground">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="auth-label text-muted-foreground">Brand</label>
              <input
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="auth-label text-muted-foreground">Description</label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="mt-1 w-full border border-border bg-transparent p-3 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="auth-label text-muted-foreground">Price</label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="auth-label text-muted-foreground">Compare at</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.compareAtPrice}
                onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="auth-label text-muted-foreground">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              >
                {PRODUCT_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="auth-label text-muted-foreground">Stock</label>
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent py-2 text-sm focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="auth-label text-muted-foreground">
                Image URLs (one per line)
              </label>
              <textarea
                required
                rows={3}
                value={form.images}
                onChange={(e) => setForm({ ...form, images: e.target.value })}
                className="mt-1 w-full border border-border bg-transparent p-3 text-sm focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on homepage
            </label>
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-foreground px-6 py-3 text-[10px] uppercase tracking-[0.25em] text-background disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[10px] uppercase tracking-[0.25em] text-muted"
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      {loading ? (
        <Skeleton className="h-48 w-full" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[10px] uppercase tracking-[0.2em] text-muted">
                <th className="pb-4 pr-4">Product</th>
                <th className="pb-4 pr-4">Category</th>
                <th className="pb-4 pr-4">Price</th>
                <th className="pb-4 pr-4">Stock</th>
                <th className="pb-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-border/50">
                  <td className="py-4 pr-4 font-medium">{p.name}</td>
                  <td className="py-4 pr-4 text-muted">{p.category}</td>
                  <td className="py-4 pr-4">{formatPrice(p.price)}</td>
                  <td className="py-4 pr-4">{p.stock}</td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-2 hover:opacity-60"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p._id)}
                        className="p-2 hover:opacity-60"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  )
}
