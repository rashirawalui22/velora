import { Link, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { APP_NAME_LOGO, APP_TAGLINE } from '@/utils/constants'

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=85'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-auth text-auth-foreground">
      <div className="grid min-h-screen lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden overflow-hidden lg:block"
        >
          <img
            src={AUTH_IMAGE}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1b1b1b] via-[#1b1b1b]/40 to-[#1b1b1b]/20"
            aria-hidden="true"
          />
          <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
            <Link
              to="/"
              className="font-sans text-xl font-light lowercase tracking-[0.28em] text-[#f5f1eb] transition-opacity hover:opacity-60"
            >
              {APP_NAME_LOGO}
            </Link>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/40">
                {APP_TAGLINE}
              </p>
              <p className="mt-4 max-w-sm font-serif text-3xl font-medium leading-snug text-[#f5f1eb] xl:text-4xl">
                Luxury living,
                <br />
                <em className="font-normal italic">intelligently composed</em>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col justify-center px-8 py-16 sm:px-12 md:px-16 lg:px-20 xl:px-24"
        >
          <Link
            to="/"
            className="mb-12 font-sans text-xl font-light lowercase tracking-[0.28em] lg:hidden"
          >
            {APP_NAME_LOGO}
          </Link>
          <Outlet />
        </motion.div>
      </div>
    </div>
  )
}
