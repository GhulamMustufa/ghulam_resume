'use client'

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react'
import type { ThemeName } from '@/types/theme'

type ThemeContextType = {
  theme: ThemeName
  setTheme: (t: ThemeName) => void
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  setTheme: () => {},
})

const THEME_KEY = 'portfolio-theme'
const isValidTheme = (t: string | null): t is ThemeName =>
  t === 'light' || t === 'dark'

function readSavedTheme(): ThemeName {
  try {
    const saved = localStorage.getItem(THEME_KEY) || document.cookie.match(/portfolio-theme=(light|dark)/)?.[1] || null
    return isValidTheme(saved) ? saved : saved?.startsWith('dark') ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start from the server-rendered theme so hydration matches; the inline
  // script in the root layout has already set data-theme before paint, so
  // colours are correct while the saved theme is read after mount.
  const [theme, setThemeState] = useState<ThemeName>(readSavedTheme)
  const hydrated = useSyncExternalStore(() => () => {}, () => true, () => false)
  const effectiveTheme: ThemeName = hydrated ? theme : 'light'
  useEffect(() => { const on = (e: StorageEvent) => { if (e.key === THEME_KEY && isValidTheme(e.newValue)) setThemeState(e.newValue) }; window.addEventListener('storage', on); return () => window.removeEventListener('storage', on) }, [])

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem(THEME_KEY, theme) } catch {}
    document.cookie = `${THEME_KEY}=${theme}; path=/; max-age=31536000; domain=.ghulam-mustafa.com; SameSite=Lax`
  }, [theme, hydrated])

  return (
    <ThemeContext.Provider value={{ theme: effectiveTheme, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
