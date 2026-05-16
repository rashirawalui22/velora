import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=90'

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3])

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Architectural interior with natural light"
          className="h-[115%] w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-foreground/25 via-foreground/10 to-background"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-foreground/30 via-transparent to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-24 lg:px-14 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-caption mb-8 text-background/80"
          >
            Velora — Elevate Everyday Living
          </motion.p>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3.25rem,11vw,9rem)] font-medium leading-[0.92] tracking-tight text-background lg:col-span-8"
            >
              Living,
              <br />
              <em className="font-normal italic">elevated</em>
              <br />
              every day
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 lg:col-start-9 lg:pb-4"
            >
              <p className="max-w-xs text-sm leading-relaxed text-background/75 md:text-base">
                A luxury AI-powered platform for modern smart living — curated
                spaces, intelligent guidance, and refined craft.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <Link
                  to="/shop"
                  className="editorial-link text-[11px] uppercase tracking-[0.25em] text-background"
                >
                  Explore Collection
                </Link>
                <Link
                  to="/assistant"
                  className="text-[11px] uppercase tracking-[0.25em] text-background/60 transition-opacity duration-500 hover:text-background"
                >
                  Open Studio
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="editorial-caption text-background/50">Scroll</span>
          <motion.span
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-12 w-px origin-top bg-background/40"
          />
        </div>
      </motion.div>
    </section>
  )
}
