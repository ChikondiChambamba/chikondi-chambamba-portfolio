import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectPage from './pages/ProjectPage'

/** Scrolls to the section in the URL hash, or to the top of a newly opened page. */
function useScrollToLocation() {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  const previousPath = useRef<string | null>(null)

  useEffect(() => {
    const firstLoad = previousPath.current === null
    const samePage = previousPath.current === pathname
    previousPath.current = pathname
    // Back and forward: the browser restores the scroll position itself.
    if (navigation === 'POP' && !firstLoad) return

    const behavior = samePage ? 'auto' : 'instant'
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView({ behavior })
      target.focus({ preventScroll: true })
    } else if (!firstLoad) {
      window.scrollTo({ top: 0, behavior })
    }
  }, [pathname, hash, key, navigation])
}

export default function App() {
  useScrollToLocation()
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="btn btn-gold fixed left-4 top-3 z-60 -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
