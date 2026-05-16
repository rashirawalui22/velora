import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError, selectAuth } from '@/redux/slices/authSlice'

export default function Signup() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, isAuthenticated } = useSelector(selectAuth)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    dispatch(clearError())
  }, [dispatch])

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setLocalError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      setLocalError('Passwords do not match')
      return
    }

    if (form.password.length < 8) {
      setLocalError('Password must be at least 8 characters')
      return
    }

    const result = await dispatch(
      registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
      })
    )

    if (registerUser.fulfilled.match(result)) {
      navigate('/', { replace: true })
    }
  }

  const displayError = localError || error

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">
        Join us
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl">
        Create account
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        Begin your considered approach to home.
      </p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-8">
        {displayError && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border-l border-red-400/60 pl-4 text-sm text-red-300/90"
            role="alert"
          >
            {displayError}
          </motion.p>
        )}

        <div>
          <label htmlFor="name" className="auth-label">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            className="auth-input"
            placeholder="Your name"
          />
        </div>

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
            autoComplete="new-password"
            required
            value={form.password}
            onChange={handleChange}
            className="auth-input"
            placeholder="Min. 8 characters"
          />
        </div>

        <div>
          <label htmlFor="confirmPassword" className="auth-label">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={form.confirmPassword}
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
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-12 text-sm text-white/40">
        Already a member?{' '}
        <Link
          to="/login"
          className="text-accent transition-opacity hover:opacity-70"
        >
          Sign in
        </Link>
      </p>
    </motion.div>
  )
}
