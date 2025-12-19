import type { ThemeName } from "./themes"

const GLOBAL_THEME_KEY = "academia_global_theme"
const THEME_UPDATE_EVENT = "themeUpdated"

export class ThemeSyncService {
  setGlobalTheme(themeName: ThemeName): void {
    if (typeof window === "undefined") return

    localStorage.setItem(GLOBAL_THEME_KEY, themeName)

    // Dispatch custom event for real-time sync
    const event = new CustomEvent(THEME_UPDATE_EVENT, { detail: { theme: themeName } })
    window.dispatchEvent(event)

    window.dispatchEvent(
      new StorageEvent("storage", {
        key: GLOBAL_THEME_KEY,
        oldValue: localStorage.getItem(GLOBAL_THEME_KEY),
        newValue: themeName,
        url: window.location.href,
      }),
    )
  }

  getGlobalTheme(): ThemeName | null {
    if (typeof window === "undefined") return null
    return localStorage.getItem(GLOBAL_THEME_KEY) as ThemeName | null
  }

  onThemeChange(callback: (theme: ThemeName) => void): () => void {
    if (typeof window === "undefined") return () => {}

    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ theme: ThemeName }>
      callback(customEvent.detail.theme)
    }

    window.addEventListener(THEME_UPDATE_EVENT, handler)

    // Return cleanup function
    return () => window.removeEventListener(THEME_UPDATE_EVENT, handler)
  }

  getLastThemeUpdate(): Date | null {
    if (typeof window === "undefined") return null
    const timestamp = localStorage.getItem("academia_theme_updated_at")
    return timestamp ? new Date(timestamp) : null
  }

  markThemeUpdated(): void {
    if (typeof window === "undefined") return
    localStorage.setItem("academia_theme_updated_at", new Date().toISOString())
  }
}

export const themeSyncService = new ThemeSyncService()
