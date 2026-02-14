"use client"

import * as React from "react"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: string
  storageKey?: string
}

type ThemeProviderState = {
  theme: string
  setTheme: (theme: string) => void
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "sourabha-scales-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState(() => {
    if (typeof window === 'undefined') {
      return defaultTheme;
    }
    try {
      return localStorage.getItem(storageKey) || defaultTheme
    } catch (e) {
      console.error("Error reading localStorage:", e)
      return defaultTheme
    }
  })

  React.useEffect(() => {
    const root = window.document.documentElement

    root.classList.remove("light", "dark")

    let effectiveTheme = theme;
    if (theme === "system") {
      effectiveTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    }
    
    root.classList.add(effectiveTheme)
  }, [theme])

  const value = {
    theme,
    setTheme: (newTheme: string) => {
      try {
        localStorage.setItem(storageKey, newTheme)
      } catch (e) {
        console.error("Error setting localStorage:", e)
      }
      setTheme(newTheme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
