import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { closeMobileMenu } from '@/redux/slices/uiSlice'
import { EDITORIAL_NAV } from '@/utils/constants'

export function MobileMenu() {
  const dispatch = useDispatch()
  const isOpen = useSelector((state) => state.ui.mobileMenuOpen)
  const handleClose = () => dispatch(closeMobileMenu())

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm md:hidden"
            onClick={handleClose}
            aria-hidden="true"
          />
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-6 py-8">
              <span className="editorial-caption">Menu</span>
              <button
                type="button"
                onClick={handleClose}
                className="text-[11px] uppercase tracking-[0.25em] transition-opacity hover:opacity-50"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 stroke-[1.25]" />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-6">
              {EDITORIAL_NAV.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                >
                  <Link
                    to={link.href}
                    onClick={handleClose}
                    className="font-serif text-4xl font-medium text-foreground transition-opacity hover:opacity-50"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.5 }}
                className="mt-8"
              >
                <Link
                  to="/cart"
                  onClick={handleClose}
                  className="editorial-caption text-foreground"
                >
                  Shopping Bag
                </Link>
              </motion.li>
            </ul>
            <div className="border-t border-border px-6 py-8">
              <Link
                to="/about"
                onClick={handleClose}
                className="editorial-caption editorial-link"
              >
                About Velora
              </Link>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}
