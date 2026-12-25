import { MotionConfig } from 'motion/react'
import { lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { PageTransition } from '@/components/layout/PageTransition'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { useSeo } from '@/hooks/useSeo'
import Home from '@/pages/Home'

const loaders = {
  '/about': () => import('@/pages/About'),
  '/services': () => import('@/pages/Services'),
  '/services/staffing-solutions': () => import('@/pages/StaffingSolutions'),
  '/services/hr-services': () => import('@/pages/HRServices'),
  '/services/software-development': () => import('@/pages/SoftwareDevelopment'),
  '/services/software-testing': () => import('@/pages/SoftwareTesting'),
  '/services/technical-writing': () => import('@/pages/TechnicalWriting'),
  '/services/technical-training': () => import('@/pages/TechnicalTraining'),
  '/industries': () => import('@/pages/Industries'),
  '/contact': () => import('@/pages/Contact'),
  '*': () => import('@/pages/NotFound'),
}
const routes = Object.entries(loaders).map(([path, load]) => ({ path, Page: lazy(load) }))

export default function App() {
  useSeo()
  const { pathname } = useLocation()

  // Fetch the other pages once the first one has settled, so later navigation is instant.
  useEffect(() => {
    const t = window.setTimeout(() => Object.values(loaders).forEach((load) => load().catch(() => {})), 2500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-lg bg-brand px-4 py-2 font-semibold text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageTransition>
          {(location) => (
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              {routes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
            </Routes>
          )}
        </PageTransition>
      </main>
      <Footer />
      <CustomCursor />
      <p aria-live="polite" className="sr-only" key={pathname}>{pathname === '/' ? 'Home' : pathname.split('/').pop()?.replace(/-/g, ' ')} page</p>
    </MotionConfig>
  )
}
