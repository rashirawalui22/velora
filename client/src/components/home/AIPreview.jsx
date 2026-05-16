import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const STUDIO_IMAGE =
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4f38?w=1200&q=85'

export function AIPreview() {
  return (
    <section className="bg-surface py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-0 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="image-reveal relative min-h-[420px] lg:min-h-[640px]"
          >
            <img
              src={STUDIO_IMAGE}
              alt="Minimal workspace with natural materials"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-foreground/15"
              aria-hidden="true"
            />
            <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12">
              <p className="editorial-caption text-background/70">Velora Studio</p>
              <p className="mt-2 font-serif text-3xl font-medium text-background md:text-4xl">
                Your project,
                <br />
                <em className="font-normal italic">composed</em>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center bg-foreground px-8 py-16 md:px-14 md:py-20 lg:px-16 lg:py-24"
          >
            <p className="editorial-caption text-background/50">Intelligence</p>
            <h2 className="mt-6 font-serif text-3xl font-medium leading-[1.15] text-background md:text-4xl lg:text-5xl">
              Describe the room.
              <br />
              Receive the plan.
            </h2>
            <p className="mt-8 max-w-md text-sm leading-[1.8] text-background/60">
              Our studio interprets your vision — materials, tools, timeline, and
              budget — with the restraint of a skilled architect and the warmth of
              a trusted maker.
            </p>

            <div className="mt-12 space-y-8 border-t border-background/10 pt-12">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-background/40">
                  You
                </p>
                <p className="mt-3 font-serif text-lg italic text-background/90">
                  &ldquo;A kitchen renovation. Calm, light oak, under eight
                  thousand.&rdquo;
                </p>
              </div>
              <div className="border-l border-accent pl-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-accent">
                  Studio
                </p>
                <p className="mt-3 text-sm leading-relaxed text-background/70">
                  Phase one: cabinetry and surfaces. Twelve tools. Estimated
                  investment $7,420. Shall we begin?
                </p>
              </div>
            </div>

            <Link
              to="/assistant"
              className="editorial-link mt-14 inline-block text-[11px] uppercase tracking-[0.25em] text-background"
            >
              Enter the Studio
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
