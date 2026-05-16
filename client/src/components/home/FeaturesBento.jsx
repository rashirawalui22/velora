import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Bot,
  ShoppingCart,
  Calendar,
  Truck,
  BarChart3,
  Shield,
  ArrowUpRight,
} from 'lucide-react'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/utils/cn'

const features = [
  {
    title: 'Smart Store',
    description:
      'Curated tools, materials, and finishes with intelligent search and filtering.',
    icon: ShoppingCart,
    href: '/shop',
    className: 'sm:col-span-2 sm:row-span-2',
    featured: true,
  },
  {
    title: 'AI DIY Assistant',
    description: 'Project plans, tool lists, and budget estimates in seconds.',
    icon: Bot,
    href: '/assistant',
    className: 'sm:col-span-2',
    featured: false,
  },
  {
    title: 'Pro Booking',
    description: 'Electricians, painters, and plumbers on your schedule.',
    icon: Calendar,
    href: '/services',
    className: '',
    featured: false,
  },
  {
    title: 'Live Tracking',
    description: 'Real-time delivery timeline with precise ETA updates.',
    icon: Truck,
    href: '/orders',
    className: '',
    featured: false,
  },
  {
    title: 'Analytics',
    description: 'Revenue insights and inventory intelligence for admins.',
    icon: BarChart3,
    href: '/admin',
    className: '',
    featured: false,
  },
  {
    title: 'Verified Pros',
    description: 'Background-checked professionals with guaranteed quality.',
    icon: Shield,
    href: '/services',
    className: 'sm:col-span-2',
    featured: false,
  },
]

export function FeaturesBento() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          badge="Platform"
          title="Everything your home needs"
          description="A unified ecosystem designed with the clarity of Apple, the utility of IKEA, and the intelligence of modern AI."
          className="mb-14"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={cn(feature.className)}
            >
              <Link
                to={feature.href}
                className={cn(
                  'group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl bento-card p-6',
                  feature.featured && 'min-h-[280px] lg:min-h-full'
                )}
              >
                {feature.featured && (
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:opacity-80"
                    aria-hidden="true"
                  />
                )}
                <div className="relative">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-muted ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-105">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
                <span className="relative mt-6 flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
