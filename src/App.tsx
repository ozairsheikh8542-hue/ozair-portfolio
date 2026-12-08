import { useEffect } from 'react'
import './App.css'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/layout/Navbar'
import { useTheme } from './hooks/useTheme'
import { About } from './sections/About'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'
import { Skills } from './sections/Skills'

function scrollToHashTarget(behavior: ScrollBehavior) {
  const { hash } = window.location
  if (!hash) return

  const targetId = hash.slice(1)
  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior })
    return
  }

  const targetElement = document.getElementById(targetId)
  if (targetElement) {
    targetElement.scrollIntoView({ behavior, block: 'start' })
  }
}

function App() {
  useTheme()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    // Ensure direct /#about loads and browser refreshes scroll to the mounted section
    const frameId = window.requestAnimationFrame(() => {
      if (window.location.hash) {
        scrollToHashTarget('auto')
      }
    })

    const handleHashOrPopState = () => {
      if (!window.location.hash) {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        })
        return
      }
      scrollToHashTarget(prefersReducedMotion ? 'auto' : 'smooth')
    }

    window.addEventListener('hashchange', handleHashOrPopState)
    window.addEventListener('popstate', handleHashOrPopState)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('hashchange', handleHashOrPopState)
      window.removeEventListener('popstate', handleHashOrPopState)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg-primary text-text-primary font-sans">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Approach />
          <Contact />
          {/* Future Footer section will be composed here */}
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
