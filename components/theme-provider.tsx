"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { getTheme, getAllThemes, type ThemeName } from "@/lib/themes"
import { themeSyncService } from "@/lib/theme-sync"

interface ThemeContextType {
  currentTheme: ThemeName
  setTheme: (theme: ThemeName) => void
  isLoading: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}

interface ThemeProviderProps {
  children: ReactNode
  initialTheme?: ThemeName
}

export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
  const getInitialTheme = (): ThemeName => {
    if (typeof window !== "undefined") {
      const savedTheme = themeSyncService.getGlobalTheme()
      if (savedTheme && getTheme(savedTheme)) {
        console.log("[v0] Loading saved theme from localStorage:", savedTheme)
        return savedTheme
      }
    }
    const fallback = initialTheme || (getAllThemes()[0].name as ThemeName)
    console.log("[v0] No saved theme, using fallback:", fallback)
    return fallback
  }

  const [currentTheme, setCurrentTheme] = useState<ThemeName>(getInitialTheme)
  const [isLoading, setIsLoading] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const applyTheme = (themeName: ThemeName) => {
    const theme = getTheme(themeName)
    if (!theme) {
      console.error("[v0] Theme not found:", themeName)
      return
    }

    const root = document.documentElement

    console.log("[v0] Applying theme:", themeName)

    // Remove all previous theme classes
    const bodyClasses = document.body.className.split(" ").filter((cls) => !cls.startsWith("theme-"))
    document.body.className = bodyClasses.join(" ")

    // Remove existing mesh blobs
    document.querySelectorAll(".mesh-blob").forEach((el) => el.remove())

    // Apply all color variables with proper naming
    Object.entries(theme.colors).forEach(([key, value]) => {
      const cssVar = `--${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`
      root.style.setProperty(cssVar, value)
    })

    root.style.setProperty("--theme-glass-blur", theme.effects.glassBlur)
    root.style.setProperty("--theme-glass-opacity", theme.effects.glassOpacity)
    root.style.setProperty("--theme-glow-color", theme.effects.glowColor)
    root.style.setProperty("--theme-glow-intensity", theme.effects.glowIntensity)
    root.style.setProperty("--theme-border-gradient", theme.effects.borderGradient)
    root.style.setProperty("--theme-saturation", theme.effects.saturation)

    document.body.classList.add(`theme-${themeName}`)

    for (let i = 1; i <= 3; i++) {
      const blob = document.createElement("div")
      blob.className = "mesh-blob"
      document.body.appendChild(blob)
    }

    console.log("[v0] Theme applied successfully with mesh gradients")
  }

  useEffect(() => {
    setIsMounted(true)
    const loadTheme = async () => {
      try {
        const response = await fetch("/api/theme")
        if (response.ok) {
          const data = await response.json()
          if (data.theme && getTheme(data.theme)) {
            console.log("[v0] Loaded theme from database:", data.theme)
            themeSyncService.setGlobalTheme(data.theme)
            setCurrentTheme(data.theme)
            applyTheme(data.theme)
            return
          }
        }
      } catch (error) {
        console.error("[v0] Failed to load theme from database:", error)
      }

      // Fallback to localStorage or default
      const themeToApply = getInitialTheme()
      setCurrentTheme(themeToApply)
      applyTheme(themeToApply)
    }

    loadTheme()
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const cleanup = themeSyncService.onThemeChange((newTheme) => {
      if (!getTheme(newTheme)) {
        console.error("[v0] Invalid theme received:", newTheme)
        return
      }
      console.log("[v0] Global theme updated to:", newTheme)
      setCurrentTheme(newTheme)
      applyTheme(newTheme)
    })

    // Check for storage changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "academia_global_theme" && e.newValue) {
        const newTheme = e.newValue as ThemeName
        if (!getTheme(newTheme)) {
          console.error("[v0] Invalid theme from storage:", newTheme)
          return
        }
        console.log("[v0] Storage theme change detected:", newTheme)
        setCurrentTheme(newTheme)
        applyTheme(newTheme)
      }
    }

    window.addEventListener("storage", handleStorageChange)

    return () => {
      cleanup()
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [isMounted])

  const handleSetTheme = (theme: ThemeName) => {
    if (!getTheme(theme)) {
      console.error("[v0] Cannot set invalid theme:", theme)
      return
    }
    console.log("[v0] Setting theme to:", theme)
    setIsLoading(true)
    setCurrentTheme(theme)

    themeSyncService.setGlobalTheme(theme)
    applyTheme(theme)

    setTimeout(() => setIsLoading(false), 300)
  }

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: handleSetTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  )
}
