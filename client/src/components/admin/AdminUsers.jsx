import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { adminService } from '@/services/adminService'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/utils/cn'

export function AdminUsers() {
  const [users, setUsers] = useState([])
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [updating, setUpdating] = useState(null)

  const load = async (page = 1, searchTerm = query) => {
    setLoading(true)
    try {
      const data = await adminService.getUsers({
        page,
        limit: 20,
        search: searchTerm || undefined,
      })
      setUsers(data.users)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(1)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    setQuery(search)
    load(1, search)
  }

  const toggleRole = async (user) => {
    const nextRole = user.role === 'admin' ? 'user' : 'admin'
    setUpdating(user._id)
    try {
      await adminService.updateUserRole(user._id, nextRole)
      await load(pagination.page)
    } catch (err) {
      setError(err.response?.data?.message || 'Role update failed')
    } finally {
      setUpdating(null)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="mb-10">
        <p className="editorial-caption">Community</p>
        <h1 className="mt-3 font-serif text-3xl font-medium md:text-4xl">
          Members
        </h1>
        <p className="mt-3 max-w-lg text-sm text-muted">
          {pagination.total} registered accounts on Velora.
        </p>
      </header>

      {error && (
        <p className="mb-6 border-l border-accent pl-4 text-sm text-muted">{error}</p>
      )}

      <form onSubmit={handleSearch} className="mb-8 flex gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email…"
            className="w-full border-b border-border bg-transparent py-2.5 pl-8 text-sm focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-foreground px-5 py-2.5 text-[10px] uppercase tracking-[0.25em] text-background"
        >
          Search
        </button>
      </form>

      {loading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <>
          <div className="overflow-x-auto border border-border">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/40 text-[10px] uppercase tracking-[0.2em] text-muted">
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Joined</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-border/50">
                    <td className="px-5 py-4 font-medium">{user.name}</td>
                    <td className="px-5 py-4 text-muted">{user.email}</td>
                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          'text-[10px] uppercase tracking-[0.2em]',
                          user.role === 'admin' ? 'text-accent' : 'text-muted'
                        )}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        disabled={updating === user._id}
                        onClick={() => toggleRole(user)}
                        className="text-[10px] uppercase tracking-[0.2em] text-muted transition-opacity hover:opacity-60 disabled:opacity-30"
                      >
                        {user.role === 'admin' ? 'Demote' : 'Make admin'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pagination.pages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => load(pagination.page - 1)}
                className="text-[10px] uppercase tracking-[0.2em] text-muted disabled:opacity-30"
              >
                Previous
              </button>
              <p className="text-xs text-muted">
                Page {pagination.page} of {pagination.pages}
              </p>
              <button
                type="button"
                disabled={pagination.page >= pagination.pages}
                onClick={() => load(pagination.page + 1)}
                className="text-[10px] uppercase tracking-[0.2em] text-muted disabled:opacity-30"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </motion.div>
  )
}
