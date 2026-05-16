import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearError, selectAuth } from '@/redux/slices/authSlice'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, isAuthenticated } = useSelector(selectAuth)

  const [form, setForm] = useState({ email: '', password: '' })

  const from = location.state?.from || '/'

  useEffect(() => {
    dispatch(clearError())
  }, [dispatch])

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await dispatch(loginUser(form))
    if (loginUser.fulfilled.match(result)) {
      navigate(from, { replace: true })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">
        Welcome back
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl">
        Sign in
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        Access your collection, studio, and craft bookings.
      </p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-8">
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border-l border-red-400/60 pl-4 text-sm text-red-300/90"
            role="alert"
          >
            {error}
          </motion.p>
        )}

        <div>
          <label htmlFor="email" className="auth-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            className="auth-input"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="auth-label">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={handleChange}
            className="auth-input"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full border border-[#f5f1eb]/30 py-4 text-[11px] uppercase tracking-[0.3em] transition-all duration-500 hover:bg-[#f5f1eb] hover:text-[#1b1b1b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-12 text-sm text-white/40">
        New to Velora?{' '}
        <Link
          to="/signup"
          className="text-accent transition-opacity hover:opacity-70"
        >
          Create an account
        </Link>
      </p>
    </motion.div>
  )
}
