import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { MobileMenu } from './MobileMenu'
import { PageTransition } from './PageTransition'

export function MainLayout() {
  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <MobileMenu />
      <main className="relative">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </div>
  )
}
