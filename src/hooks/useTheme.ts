import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const THEME_STORAGE_KEY = 'uzair-portfolio-theme'
const LIGHT_THEME_COLOR = '#F2F0EB'
const DARK_THEME_COLOR = '#162331'

const listeners = new Set<() => void>()
let transitionTimer: number | undefined
let listenersBound = false

function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

function getCurrentTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'light' || attr === 'dark') {
      return attr
    }
  }
  return getStoredTheme() ?? getSystemTheme()
}

function applyThemeToDocument(theme: Theme, animate: boolean) {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  if (animate) {
    root.classList.add('theme-transitioning')
    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer)
    }
    transitionTimer = window.setTimeout(() => {
      root.classList.remove('theme-transitioning')
      transitionTimer = undefined
    }, 320)
  }

  root.setAttribute('data-theme', theme)
  root.style.colorScheme = theme

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute(
      'content',
      theme === 'light' ? LIGHT_THEME_COLOR : DARK_THEME_COLOR,
    )
  }
}

function notifySubscribers() {
  listeners.forEach((listener) => listener())
}

function bindGlobalListeners() {
  if (listenersBound || typeof window === 'undefined') return
  listenersBound = true

  const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
  const handleSystemChange = () => {
    if (getStoredTheme() === null) {
      applyThemeToDocument(getSystemTheme(), true)
      notifySubscribers()
    }
  }

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const next =
        event.newValue === 'light' || event.newValue === 'dark'
          ? event.newValue
          : getSystemTheme()
      applyThemeToDocument(next, true)
      notifySubscribers()
    }
  }

  mediaQuery.addEventListener('change', handleSystemChange)
  window.addEventListener('storage', handleStorageChange)
}

function subscribe(listener: () => void) {
  bindGlobalListeners()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    getCurrentTheme,
    (): Theme => 'dark',
  )

  const setTheme = useCallback((nextTheme: Theme) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
    }
    applyThemeToDocument(nextTheme, true)
    notifySubscribers()
  }, [])

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = getCurrentTheme() === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
  }, [setTheme])

  return {
    theme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
    setTheme,
    toggleTheme,
  }
}
