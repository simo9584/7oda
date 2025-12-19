"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { getAllThemes, type ThemeName } from "@/lib/themes"
import { updateTheme } from "@/lib/actions/theme-actions"
import { useTheme } from "@/components/theme-provider"
import { useToast } from "@/hooks/use-toast"

export function ThemeSelector() {
  const themes = getAllThemes()
  const { currentTheme, setTheme } = useTheme()
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  const handleThemeChange = async (themeName: ThemeName) => {
    setIsSaving(true)

    try {
      setTheme(themeName)

      // Save to database
      const result = await updateTheme(themeName)

      if (result.success) {
        toast({
          title: "تم تحديث الثيم",
          description: "تم تطبيق الثيم الجديد بنجاح",
        })
      } else {
        toast({
          title: "خطأ",
          description: result.error || "حدث خطأ في تحديث الثيم",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ في تحديث الثيم",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">اختر الثيم</h2>
        <p className="mt-2 text-muted-foreground">اختر المظهر المناسب للمنصة</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme, index) => {
          const isActive = currentTheme === theme.name

          return (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <button
                onClick={() => handleThemeChange(theme.name)}
                disabled={isSaving}
                className={`glass-card glass-hover w-full rounded-xl p-6 text-right transition-all ${
                  isActive ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                }`}
              >
                {isActive && (
                  <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-5 w-5" />
                  </div>
                )}

                <div className="mb-4">
                  <div
                    className="h-24 rounded-lg"
                    style={{
                      background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
                    }}
                  />
                </div>

                <h3 className="mb-2 text-xl font-bold text-foreground">{theme.displayNameAr}</h3>
                <p className="text-sm text-muted-foreground">{theme.descriptionAr}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <div
                    className="h-8 w-8 rounded-full border-2 border-border"
                    style={{ backgroundColor: theme.colors.primary }}
                  />
                  <div
                    className="h-8 w-8 rounded-full border-2 border-border"
                    style={{ backgroundColor: theme.colors.accent }}
                  />
                  <div
                    className="h-8 w-8 rounded-full border-2 border-border"
                    style={{ backgroundColor: theme.colors.background }}
                  />
                </div>
              </button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
