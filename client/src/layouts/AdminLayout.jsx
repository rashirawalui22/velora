import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  ArrowLeft,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '@/redux/slices/authSlice'
import { cn } from '@/utils/cn'

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/inventory', label: 'Inventory', icon: Package },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/users', label: 'Members', icon: Users },
]

export function AdminLayout() {
  const user = useSelector(selectUser)
  const location = useLocation()

  return (
    <div className="min-h-[calc(100svh-72px)] bg-background pt-20 md:pt-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex min-h-[calc(100svh-72px)]"
      >
        <aside className="hidden w-[240px] shrink-0 flex-col border-r border-border bg-foreground text-background lg:flex xl:w-[260px]">
          <motion.div className="flex flex-1 flex-col px-6 py-10">
            <Link
              to="/"
              className="mb-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-background/50 transition-opacity hover:text-background/80"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              velora
            </Link>

            <p className="text-[10px] uppercase tracking-[0.4em] text-background/40">
              Command
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium leading-tight">
              Studio
              <br />
              <em className="font-normal italic text-background/70">desk</em>
            </h2>

            <nav className="mt-12 flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors',
                      isActive
                        ? 'bg-background/10 text-background'
                        : 'text-background/45 hover:bg-background/5 hover:text-background/80'
                    )
                  }
                >
                  <item.icon className="h-4 w-4 stroke-[1.25]" />
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto border-t border-background/10 pt-8">
              <p className="text-[10px] uppercase tracking-[0.25em] text-background/35">
                Signed in
              </p>
              <p className="mt-2 text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-background/45">{user?.email}</p>
            </div>
          </motion.div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-border px-5 py-4 md:px-8 lg:hidden">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'shrink-0 px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors',
                      isActive
                        ? 'bg-foreground text-background'
                        : 'border border-border text-muted'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-10 lg:px-12">
            <Outlet key={location.pathname} />
          </main>
        </div>
      </motion.div>
    </div>
  )
}
