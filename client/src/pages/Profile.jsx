import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { logoutUser, selectUser, selectIsAdmin } from '@/redux/slices/authSlice'
import { Container } from '@/components/ui/container'

export default function Profile() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const isAdmin = useSelector(selectIsAdmin)

  const handleLogout = () => {
    dispatch(logoutUser())
  }

  if (!user) return null

  return (
    <section className="px-6 pt-32 pb-24 md:px-10 lg:px-14">
      <Container className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="editorial-caption mb-6">Your account</p>
          <h1 className="font-serif text-4xl font-medium tracking-tight md:text-5xl">
            {user.name}
          </h1>
          <p className="mt-3 text-sm text-muted">{user.email}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="border border-border px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {user.role}
            </span>
            {isAdmin && (
              <Link
                to="/admin"
                className="border border-accent/30 bg-accent-muted px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-accent transition-opacity hover:opacity-70"
              >
                Admin dashboard
              </Link>
            )}
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Member since{' '}
            {new Date(user.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              year: 'numeric',
            })}
          </p>

          <div className="mt-14 flex flex-wrap gap-8">
            <Link
              to="/orders"
              className="text-[11px] uppercase tracking-[0.25em] text-foreground transition-opacity hover:opacity-60"
            >
              Order history
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="editorial-link text-[11px] uppercase tracking-[0.25em]"
            >
              Sign out
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
