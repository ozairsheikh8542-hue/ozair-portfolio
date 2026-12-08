import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTheme } from '../../hooks/useTheme'
import { CONTACT_CONFIG } from '../../data/contact'

interface NavLinkItem {
  label: string
  href: string
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: CONTACT_CONFIG.sectionHref },
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const shouldReduceMotion = Boolean(useReducedMotion())
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const isDark = theme === 'dark'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        isMobileMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const handleAnchorNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    closeMobileMenu()

    if (!href.startsWith('#')) return
    const targetId = href.slice(1)
    const targetElement = document.getElementById(targetId)
    if (!targetElement) return

    event.preventDefault()

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    const behavior: ScrollBehavior = shouldReduceMotion ? 'auto' : 'smooth'

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior })
      return
    }

    targetElement.scrollIntoView({ behavior, block: 'start' })
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'border-border-subtle bg-[var(--glass-bg-elevated)] shadow-[var(--shadow)]'
          : 'border-border-subtle/70 bg-[var(--glass-bg)]'
      } backdrop-blur-[var(--glass-blur)]`}
    >
      <div className="container-shell">
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(event) => handleAnchorNavigation(event, '#home')}
            aria-label="MD Ozair Siddique — Back to home"
            className="inline-flex w-fit shrink-0 items-center whitespace-nowrap font-display text-[13px] font-bold uppercase tracking-[0.06em] text-text-primary transition-colors duration-200 hover:text-accent-primary sm:text-base sm:tracking-[0.08em] lg:justify-self-start"
          >
            <span>{CONTACT_CONFIG.brandName}</span>
            <span className="text-accent-primary" aria-hidden="true">
              .
            </span>
          </a>

          {/* Centered Desktop Navigation Links */}
          <ul className="hidden items-center gap-7 lg:flex lg:justify-self-center xl:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleAnchorNavigation(event, link.href)}
                  className="group relative inline-flex items-center py-1 text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-accent-primary to-transparent transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls: Theme Toggle, CTA & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:justify-self-end">
            {/* Accessible Theme Switcher */}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              onClick={toggleTheme}
              aria-label={
                isDark ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="relative inline-flex h-9 w-[64px] shrink-0 cursor-pointer items-center justify-between rounded-full border border-border-subtle bg-bg-card/90 p-1 shadow-xs transition-colors duration-200 hover:border-accent-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: isDark ? 28 : 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 460, damping: 32 }
                }
                className="pointer-events-none absolute left-1 top-1 h-[26px] w-[26px] rounded-full border border-border-subtle bg-bg-elevated shadow-sm"
              />
              <span
                className={`relative z-10 flex h-[26px] w-[26px] items-center justify-center transition-colors duration-200 ${
                  !isDark ? 'text-accent-primary' : 'text-text-muted'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span
                className={`relative z-10 flex h-[26px] w-[26px] items-center justify-center transition-colors duration-200 ${
                  isDark ? 'text-accent-primary' : 'text-text-muted'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <a
              href={CONTACT_CONFIG.sectionHref}
              onClick={(event) =>
                handleAnchorNavigation(event, CONTACT_CONFIG.sectionHref)
              }
              className="group hidden items-center gap-1.5 rounded-[var(--radius-pill)] border border-accent-primary/40 bg-accent-primary/10 px-4 py-2 text-sm font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary hover:bg-accent-primary/15 hover:text-accent-text hover:shadow-[var(--glow-cyan)] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle bg-bg-card/85 text-text-primary transition-colors duration-200 hover:border-accent-primary/50 hover:text-accent-primary lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Overlay Mobile & Tablet Navigation Drawer (out of document flow) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-x-0 top-full z-50 border-y border-border-subtle bg-[var(--glass-bg-elevated)] shadow-[var(--shadow)] backdrop-blur-[var(--glass-blur)] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-shell flex flex-col gap-1.5 py-4"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => handleAnchorNavigation(event, link.href)}
                      className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors duration-200 hover:bg-bg-secondary/80 hover:text-accent-text"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent-primary/50"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-2 border-t border-border-subtle pt-3 sm:hidden">
                <a
                  href={CONTACT_CONFIG.sectionHref}
                  onClick={(event) =>
                    handleAnchorNavigation(event, CONTACT_CONFIG.sectionHref)
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-accent-primary/40 bg-accent-primary/10 px-4 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent-primary hover:bg-accent-primary/15 hover:text-accent-text hover:shadow-[var(--glow-cyan)]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-accent-text"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
