import React, { useEffect, useLayoutEffect, useCallback, useRef, useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { ThemeProvider } from './utils/themeContext'
import { SEOHead } from './components/seo/SEOHead'
import { Navbar } from './components/Navbar'
import { Hero3D } from './components/Hero3D'
import { PillarStack } from './components/pillars/PillarStack'
import { About } from './components/About'
import { WhyChooseUs } from './components/WhyChooseUs'
import { Contact } from './components/Contact'
import { SocialMediaSection } from './components/SocialMediaSection'
import { Footer } from './components/Footer'
import { IntroSequence } from './components/intro/IntroSequence'
import { SectionRailTracker } from './components/ui/SectionRailTracker'

import { useDeviceProfile } from './utils/useDeviceProfile'
import { ambientAudio } from './utils/audioEngine'

// Lazy-loaded page-level views for faster initial load
const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const AcademicsPage = lazy(() => import('./pages/AcademicsPage'))
const ComingSoon = lazy(() => import('./pages/ComingSoon'))

gsap.registerPlugin(ScrollTrigger)

// Scroll restoration on route change (document.title is managed by SEOHead)
function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(raf)
  }, [pathname])
  return null
}


function MainLayout() {
  const device = useDeviceProfile()
  const lenisRef = useRef<Lenis | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Prevent automatic browser scroll restoration on refresh and strip rogue why-us hash
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    if (window.location.hash === '#why-us') {
      window.history.replaceState(null, document.title, window.location.pathname)
    }
  }, [])

  const isDesktopIntroTarget =
    (device.isLaptop || device.isTV || device.isUltrawide) &&
    !device.isMobile &&
    !device.isTablet &&
    device.width >= 1024 &&
    !device.isTouch

  const [introFinished, setIntroFinished] = useState(true)
  const [forceReplay, setForceReplay] = useState(false)
  const [heroAwake, setHeroAwake] = useState(true)
  const [railIgnited, setRailIgnited] = useState(true)

  // Ensure mobile and tablet immediately wake hero and mark intro as finished
  useEffect(() => {
    if (!isDesktopIntroTarget && !introFinished) {
      setIntroFinished(true)
      setHeroAwake(true)
      setIsIntroHandoff(false)
      setRailIgnited(true)
    }
  }, [isDesktopIntroTarget, introFinished])

  // Initialize Lenis smooth scroll ONLY on non-touch desktop devices and when reduced motion is off
  useEffect(() => {
    if (device.isTouch) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Turn off lagSmoothing so GSAP ticker doesn't introduce jumpy compensation on 60Hz/120Hz displays
    gsap.ticker.lagSmoothing(0)

    const lenis = new Lenis({
      duration: 0.78,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      syncTouch: false,
      autoRaf: false,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateTicker)

    return () => {
      gsap.ticker.remove(updateTicker)
      lenis.destroy()
    }
  }, [device.isTouch])

  // Lock body scroll only while intro sequence is in progress on desktop
  useEffect(() => {
    if (isDesktopIntroTarget && !introFinished) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      if (lenisRef.current) {
        lenisRef.current.resize()
      }
      const timer = setTimeout(() => {
        ScrollTrigger.refresh()
      }, 50)
      return () => clearTimeout(timer)
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isDesktopIntroTarget, introFinished])

  const scrollTo = useCallback((id: string) => {
    if (id === 'home' || id === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.1 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // Handle incoming scroll request from subpage navigation
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo && introFinished) {
      const targetId = state.scrollTo
      // Clear navigation state immediately so subsequent refreshes don't auto-jump
      navigate(location.pathname, { replace: true, state: {} })
      ambientAudio.setSoundSuppressed(true)
      const timer = setTimeout(() => {
        scrollTo(targetId)
        setTimeout(() => {
          ambientAudio.setSoundSuppressed(false)
        }, 1100)
      }, 150)
      return () => clearTimeout(timer)
    } else if (location.pathname === '/' && !state?.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      lenisRef.current?.scrollTo(0, { immediate: true })
    }
  }, [location.state, location.pathname, introFinished, scrollTo, navigate])

  const [isIntroHandoff, setIsIntroHandoff] = useState(false)

  const handleHandoffStart = useCallback(() => {
    setIsIntroHandoff(true)
    setHeroAwake(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [])

  const handleWordmarkDocked = useCallback(() => {
    setRailIgnited(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true)
    setForceReplay(false)
    setHeroAwake(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [])

  const handleReplayIntro = useCallback(() => {
    if (!isDesktopIntroTarget) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIsIntroHandoff(false)
    setIntroFinished(false)
    setHeroAwake(false)
    setRailIgnited(false)
    setForceReplay(true)
  }, [isDesktopIntroTarget])

  return (
    <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors duration-300">

      {/* Intro sequence strictly for Laptop & TV screens */}
      {isDesktopIntroTarget && !introFinished && (
        <IntroSequence
          forceReplay={forceReplay}
          onHandoffStart={handleHandoffStart}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Main layout is rendered in natural flow */}
      <div className="relative w-full">
        <Navbar onScrollTo={scrollTo} onReplayIntro={isDesktopIntroTarget ? handleReplayIntro : undefined} />
        <SectionRailTracker onScrollTo={scrollTo} ignited={railIgnited} isIntroTarget={isDesktopIntroTarget} />

        <main id="home">
          {/* Act 1: Hero Section */}
          <Hero3D
            visible={heroAwake || introFinished || !isDesktopIntroTarget}
            isIntroHandoff={isIntroHandoff}
            onScrollToDivision={scrollTo}
            onWordmarkDocked={handleWordmarkDocked}
          />

          {/* Act 2: Dedicated Division Sections (P, S, A) */}
          <PillarStack />

          {/* Act 3: Studio Manifesto & Telemetry */}
          <About />

          {/* Act 4: Milestones & Delivery Blueprint */}
          <WhyChooseUs />

          {/* Act 5: Community & Dispatch (All Devices) */}
          <SocialMediaSection />

          {/* Act 6: Direct Founders Contact */}
          <Contact />
        </main>

        <Footer onScrollTo={scrollTo} onReplayIntro={handleReplayIntro} />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SEOHead />
        <ScrollToTop />
        <Suspense fallback={<div className="min-h-screen bg-[var(--bg-base)]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<MainLayout />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  )
}
