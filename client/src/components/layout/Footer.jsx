import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Logo } from './Logo'
import { APP_TAGLINE } from '@/utils/constants'

const links = [
  { label: 'Collection', href: '/shop' },
  { label: 'Craft', href: '/services' },
  { label: 'Studio', href: '/assistant' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20 lg:px-14">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-16 md:flex-row md:items-start md:justify-between"
        >
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              {APP_TAGLINE}. A luxury platform for modern smart living — minimal,
              cinematic, and intelligently composed.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[11px] uppercase tracking-[0.25em] text-foreground transition-opacity duration-500 hover:opacity-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-16 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © {new Date().getFullYear()} Velora
          </p>
          <p className="font-serif text-sm italic text-muted">
            {APP_TAGLINE}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
