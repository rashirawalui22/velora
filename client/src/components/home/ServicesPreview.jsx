import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SERVICES } from '@/utils/constants'

export function ServicesPreview() {
  return (
    <section className="border-t border-border bg-background py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y:  0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="editorial-caption mb-6">Craftspeople</p>
            <h2 className="max-w-lg font-serif text-4xl font-medium leading-[1.1] md:text-5xl lg:text-6xl">
              Hands that
              <br />
              <span className="italic font-normal">understand</span> space
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
            Vetted masters for the work that demands presence — electrical,
            finishes, and the poetry of water through stone.
          </p>
        </motion.div>

        <div className="grid gap-px bg-border md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative bg-background"
            >
              <Link
                to={`/services?type=${service.id}`}
                className="block"
              >
                <div className="image-reveal relative aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-foreground/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-6 top-6 font-serif text-5xl font-light text-background/30">
                    {service.number}
                  </span>
                </div>
                <div className="px-6 py-8 md:px-8 md:py-10">
                  <h3 className="font-serif text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <span className="editorial-link mt-8 inline-block text-[10px] uppercase tracking-[0.3em]">
                    Reserve
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
