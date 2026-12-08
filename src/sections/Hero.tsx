import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { useTheme } from '../hooks/useTheme'

const AIAutomationScene = lazy(
  () => import('../components/3d/AIAutomationScene'),
)

const HERO_TECHNOLOGIES: readonly string[] = [
  'n8n',
  'Make.com',
  'OpenAI API',
  'AI Agents',
  'GoHighLevel',
]

function HeroBackdropFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 62%, var(--ambient-warm) 0%, var(--ambient-deep) 44%, transparent 74%)',
        }}
      />
    </div>
  )
}

export function Hero() {
  const { theme } = useTheme()
  const shouldReduceMotion = Boolean(useReducedMotion())
  const sectionRef = useRef<HTMLElement>(null)
  const scrollProgressRef = useRef(0)

  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateViewport = () => {
      setIsCompactViewport(mediaQuery.matches)
    }

    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest
  })

  // Gradual scroll transition out of Hero foreground without React re-renders
  const contentOpacity = useTransform(scrollYProgress, [0.35, 0.95], [1, 0.15])
  const contentTranslateY = useTransform(scrollYProgress, [0, 1], [0, -56])

  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[114svh] scroll-mt-16 flex-col items-center justify-start overflow-x-clip bg-bg-primary pb-24 pt-7 sm:scroll-mt-[4.5rem] sm:pb-32 sm:pt-10 lg:pb-36 lg:pt-10"
    >
      {/* Sticky Full-Bleed Background 3D AI Business Automation Environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="sticky top-16 h-[calc(100svh-4rem)] w-full overflow-hidden sm:top-[4.5rem] sm:h-[calc(100svh-4.5rem)]">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                'radial-gradient(ellipse 75% 60% at 50% 62%, var(--ambient-warm) 0%, var(--ambient-deep) 44%, transparent 76%)',
            }}
          />
          <Suspense fallback={<HeroBackdropFallback />}>
            <AIAutomationScene
              theme={theme}
              isCompact={isCompactViewport}
              reducedMotion={shouldReduceMotion}
              scrollProgressRef={scrollProgressRef}
            />
          </Suspense>

          {/* Unobtrusive Corner Scroll Cue */}
          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
            className="pointer-events-none absolute bottom-5 right-6 z-10 hidden items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-text-muted backdrop-blur-md md:inline-flex"
          >
            <span>Scroll</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-3.5 w-3.5 text-accent-text" />
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Seamless Radial Readability Veil Behind Centered Foreground Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 68% 50% at 50% 34%, var(--hero-scrim-strong) 0%, var(--hero-scrim-soft) 52%, transparent 82%)',
        }}
      />

      {/* Horizontally Centered Foreground Hero Content */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: contentOpacity, y: contentTranslateY }
        }
        className="container-shell relative z-10 flex w-full flex-col items-center text-center"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: enterEase }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-bg-card/85 px-4 py-1.5 shadow-xs backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent-primary"
            />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text sm:text-xs">
              AI AUTOMATION SPECIALIST
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: enterEase,
            }}
            className="font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[2.95rem] md:text-[3.35rem] lg:text-[3.75rem]"
          >
            Building Intelligent Systems That Work For Businesses.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: enterEase,
            }}
            className="mt-5 max-w-[58ch] text-[15px] leading-[1.7] text-text-secondary sm:mt-6 sm:text-lg"
          >
            I design and build AI-powered automations, intelligent agents and
            connected business systems that help businesses reduce manual work
            and improve operations.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: shouldReduceMotion ? 0 : 0.18,
              ease: enterEase,
            }}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-cta px-6 py-3 text-sm font-semibold text-accent-primary-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-cta-hover hover:text-accent-primary-ink hover:shadow-[var(--glow-accent)] sm:w-auto sm:text-[15px]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-bg-card/90 px-6 py-3 text-sm font-medium text-text-primary shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/60 hover:bg-bg-elevated hover:text-accent-text sm:w-auto sm:text-[15px]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Technology Labels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: shouldReduceMotion ? 0 : 0.24,
              ease: enterEase,
            }}
            className="mt-6 w-full max-w-2xl border-t border-border-subtle pt-5 sm:mt-7"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
              Core Automation &amp; Agent Stack
            </p>
            <ul
              aria-label="Core automation technologies"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {HERO_TECHNOLOGIES.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center rounded-md border border-border-subtle bg-bg-card/85 px-3 py-1.5 text-xs font-medium text-text-secondary shadow-2xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/50 hover:text-accent-text sm:text-[13px]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
