import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, ShoppingBag } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMobileMenu } from '@/redux/slices/uiSlice'
import { selectCartCount } from '@/redux/slices/cartSlice'
import { selectWishlistCount } from '@/redux/slices/wishlistSlice'
import { selectIsAuthenticated } from '@/redux/slices/authSlice'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { EDITORIAL_NAV } from '@/utils/constants'
import { Logo } from './Logo'
import { cn } from '@/utils/cn'

export function Navbar() {
  const dispatch = useDispatch()
  const location = useLocation()
  const scrolled = useScrollPosition(40)
  const cartCount = useSelector(selectCartCount)
  const wishlistCount = useSelector(selectWishlistCount)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isHomeHero = location.pathname === '/' && !scrolled

  const linkClass = cn(
    'editorial-link text-[11px] uppercase tracking-[0.25em] transition-colors duration-500',
    isHomeHero ? 'text-background after:bg-background' : 'text-foreground'
  )

  const iconClass = cn(
    'transition-colors duration-500',
    isHomeHero ? 'text-background' : 'text-foreground'
  )

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
        scrolled
          ? 'glass-nav py-4'
          : 'bg-transparent py-6 md:py-8',
        isHomeHero && !scrolled && 'glass-nav-dark'
      )}
    >
      <nav
        className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14"
        aria-label="Main navigation"
      >
        <ul className="hidden flex-1 items-center gap-10 md:flex">
          {EDITORIAL_NAV.slice(0, 2).map((link) => (
            <li key={link.href}>
              <NavLink to={link.href} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Logo
          className="md:absolute md:left-1/2 md:-translate-x-1/2"
          variant={isHomeHero ? 'light' : 'default'}
        />

        <div className="flex flex-1 items-center justify-end gap-6 md:gap-10">
          <NavLink
            to="/assistant"
            className={cn(linkClass, 'hidden md:inline-block')}
          >
            Studio
          </NavLink>

          <Link
            to="/wishlist"
            className={cn(
              'hidden items-center gap-2 text-[11px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50 sm:flex',
              iconClass
            )}
          >
            Saved
            {wishlistCount > 0 && (
              <span className="font-serif text-sm normal-case tracking-normal text-accent">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className={cn(
              'group relative flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50',
              iconClass
            )}
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.25]" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="font-serif text-sm normal-case tracking-normal text-accent">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to={isAuthenticated ? '/profile' : '/login'}
            className={cn(
              'hidden text-[11px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50 md:inline-block',
              iconClass
            )}
          >
            {isAuthenticated ? 'Account' : 'Sign in'}
          </Link>

          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className={cn(
              'flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50 md:hidden',
              iconClass
            )}
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4 stroke-[1.25]" />
            Menu
          </button>
        </div>
      </nav>
    </motion.header>
  )
}
