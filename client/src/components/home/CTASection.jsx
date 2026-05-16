import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=85'

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[70vh] md:min-h-[85vh]">
        <img
          src={CTA_IMAGE}
          alt="Serene living space"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-foreground/40"
          aria-hidden="true"
        />
        <motion.div
          className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center px-6 text-center md:min-h-[85vh] md:px-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="editorial-caption mb-8 text-background/60">
            Begin
          </p>
          <h2 className="max-w-3xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[1.05] tracking-tight text-background">
            Your home deserves
            <br />
            <em className="font-normal italic">the same care</em>
            <br />
            as everything else you love
          </h2>
          <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-background/65">
            Join a community of homeowners who choose patience, quality, and
            intelligent craft over haste.
          </p>
          <div className="mt-14 flex flex-col items-center gap-6 sm:flex-row sm:gap-12">
            <Link
              to="/signup"
              className="border border-background/60 px-10 py-4 text-[11px] uppercase tracking-[0.25em] text-background transition-all duration-500 hover:bg-background hover:text-foreground"
            >
              Create account
            </Link>
            <Link
              to="/shop"
              className="editorial-link text-[11px] uppercase tracking-[0.25em] text-background"
            >
              Browse collection
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
