import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PlaceholderPage({ title, description, badge = 'Coming soon' }) {
  return (
    <section className="flex min-h-[70vh] items-center px-6 pt-32 pb-20 md:px-10 lg:px-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-lg text-center"
      >
        <p className="editorial-caption mb-8">{badge}</p>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted">{description}</p>
        <Link
          to="/"
          className="editorial-link mt-12 inline-block text-[11px] uppercase tracking-[0.25em]"
        >
          Return home
        </Link>
      </motion.div>
    </section>
  )
}
