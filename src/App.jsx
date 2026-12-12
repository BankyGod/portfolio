import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router'
import { AnimatePresence } from 'motion/react'
import { useEffect, useRef } from 'react'
import Home from './pages/Home'
import ProjectDetail from './components/ProjectDetail'
import PageTransition from './components/PageTransition'

function ScrollManager() {
  const { pathname, hash, search } = useLocation()
  const navigate = useNavigate()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false

      // Always open on the hero after a fresh load/refresh
      if (hash) {
        navigate(`${pathname}${search}`, { replace: true })
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    if (hash) {
      const id = hash.slice(1)
      let cancelled = false
      let frameId = 0
      const startedAt = performance.now()

      const tryScroll = () => {
        if (cancelled) return
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        if (performance.now() - startedAt < 1000) {
          frameId = requestAnimationFrame(tryScroll)
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
        }
      }

      frameId = requestAnimationFrame(tryScroll)
      return () => {
        cancelled = true
        cancelAnimationFrame(frameId)
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash, search, navigate])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <>
      <ScrollManager />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/work/:projectId" element={<ProjectDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename="/portfolio">
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
