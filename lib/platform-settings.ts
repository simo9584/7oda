export interface PlatformSettings {
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  logo: string
  email: string
  phone: string
}

const PLATFORM_SETTINGS_KEY = "platform_settings"

// Default settings
const DEFAULT_SETTINGS: PlatformSettings = {
  name: "Zeitouna",
  nameAr: "الزيتونة",
  description: "Academic Knowledge Sharing Platform",
  descriptionAr: "منصة مشاركة المعرفة الأكاديمية",
  logo: "🎓",
  email: "support@zeitouna.edu",
  phone: "+1234567890",
}

export const platformSettingsService = {
  getSettings(): PlatformSettings {
    // Try to get from localStorage first (client-side cache)
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(PLATFORM_SETTINGS_KEY)
      if (stored) {
        try {
          return JSON.parse(stored)
        } catch {
          // Fall through to default
        }
      }
    }

    return DEFAULT_SETTINGS
  },

  async fetchSettings(): Promise<PlatformSettings> {
    try {
      const response = await fetch("/api/settings")
      const result = await response.json()

      if (result.success) {
        const settings = result.settings as PlatformSettings
        if (typeof window !== "undefined") {
          localStorage.setItem(PLATFORM_SETTINGS_KEY, JSON.stringify(settings))
        }
        return settings
      }
    } catch (error) {
      console.error("Error fetching settings:", error)
    }

    return DEFAULT_SETTINGS
  },

  updateSettings(settings: Partial<PlatformSettings>): PlatformSettings {
    const current = this.getSettings()
    const updated = { ...current, ...settings }

    if (typeof window !== "undefined") {
      localStorage.setItem(PLATFORM_SETTINGS_KEY, JSON.stringify(updated))

      // Trigger storage event for cross-tab sync
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: PLATFORM_SETTINGS_KEY,
          newValue: JSON.stringify(updated),
        }),
      )
    }

    return updated
  },

  resetToDefaults(): PlatformSettings {
    if (typeof window !== "undefined") {
      localStorage.setItem(PLATFORM_SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS))
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: PLATFORM_SETTINGS_KEY,
          newValue: JSON.stringify(DEFAULT_SETTINGS),
        }),
      )
    }
    return DEFAULT_SETTINGS
  },

  subscribeToChanges(callback: (settings: PlatformSettings) => void): () => void {
    if (typeof window === "undefined") {
      return () => {}
    }

    const handler = (e: StorageEvent) => {
      if (e.key === PLATFORM_SETTINGS_KEY && e.newValue) {
        try {
          callback(JSON.parse(e.newValue))
        } catch {
          callback(DEFAULT_SETTINGS)
        }
      }
    }

    window.addEventListener("storage", handler)
    return () => window.removeEventListener("storage", handler)
  },
}
