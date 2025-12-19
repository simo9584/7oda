"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Palette, Check, Sparkles, Globe, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getAllThemes, type ThemeName } from "@/lib/themes"
import { updateTheme } from "@/lib/actions/theme-actions"
import { themeSyncService } from "@/lib/theme-sync"
import { useToast } from "@/hooks/use-toast"
import { useTheme } from "@/components/theme-provider"

export default function ThemeSettingsPage() {
  const { currentTheme: activeTheme, setTheme: applyTheme } = useTheme()
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const themes = getAllThemes()

  const handleThemeChange = async (themeName: ThemeName) => {
    setLoading(true)

    try {
      themeSyncService.setGlobalTheme(themeName)
      themeSyncService.markThemeUpdated()
      applyTheme(themeName)

      const result = await updateTheme(themeName)

      if (result.success) {
        toast({
          title: "تم تحديث الثيم بنجاح",
          description: "تم تطبيق الثيم الجديد على جميع المستخدمين في الوقت الفعلي",
          duration: 3000,
        })
      } else {
        toast({
          title: "تحذير",
          description: "تم تطبيق الثيم محلياً، لكن فشل الحفظ في قاعدة البيانات",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "تم التطبيق محلياً",
        description: "الثيم مطبق، لكن قد لا يتم حفظه للجلسات المستقبلية",
        variant: "destructive",
      })
    }

    setLoading(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
            <Palette className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">إدارة الثيمات المتقدمة</h1>
            <p className="text-muted-foreground">ثيمات احترافية مع تأثيرات زجاجية متقدمة وتدرجات متحركة</p>
          </div>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-5 w-5 text-primary" />
            <div className="flex-1">
              <h3 className="mb-1 font-semibold text-foreground">تحديث الثيم العام</h3>
              <p className="text-sm text-muted-foreground">
                عند تغيير الثيم، سيتم تطبيقه تلقائياً على جميع المستخدمين في الوقت الفعلي مع تأثيرات Mesh Gradients
                متحركة
              </p>
            </div>
            <Zap className="h-5 w-5 animate-pulse text-accent" />
          </div>
        </div>
      </div>

      {/* Themes Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme, index) => {
          const isActive = activeTheme === theme.name

          return (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group relative"
            >
              <div
                className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                  isActive
                    ? "border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50 hover:shadow-md"
                }`}
              >
                {/* Preview */}
                <div className="relative h-48 p-6" style={{ background: getThemePreviewGradient(theme.name) }}>
                  {/* Glass card preview */}
                  <div
                    className="absolute inset-6 rounded-xl border shadow-lg"
                    style={{
                      background: theme.colors.card,
                      backdropFilter: `blur(${theme.effects.glassBlur})`,
                      borderColor: theme.colors.border,
                    }}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <Sparkles className="h-8 w-8 animate-pulse" style={{ color: theme.colors.primary }} />
                      <div className="text-sm font-semibold" style={{ color: theme.colors.cardForeground }}>
                        معاينة الثيم
                      </div>
                    </div>
                  </div>

                  {/* Active badge */}
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg"
                    >
                      <Check className="h-3 w-3" />
                      مفعّل
                    </motion.div>
                  )}
                </div>

                {/* Info */}
                <div className="bg-card p-6">
                  <h3 className="mb-1 text-xl font-heading font-bold text-foreground">{theme.displayNameAr}</h3>
                  <p className="mb-1 text-sm text-muted-foreground">{theme.displayName}</p>
                  <p className="mb-4 text-sm text-muted-foreground">{theme.descriptionAr}</p>

                  <Button
                    onClick={() => handleThemeChange(theme.name)}
                    disabled={loading || isActive}
                    className="w-full"
                    variant={isActive ? "secondary" : "default"}
                  >
                    {loading ? "جاري التطبيق..." : isActive ? "الثيم المفعّل حالياً" : "تفعيل الثيم"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Info Box */}
      <div className="rounded-xl border border-border bg-muted/50 p-6">
        <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-foreground">
          <Sparkles className="h-5 w-5 text-accent" />
          معلومات عن الثيمات المتقدمة
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Holographic Soft Glass:</strong> زجاج ناعم مع تدرجات خزامي وأزرق
                سماوي متحركة - هادئ وأثيري
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Deep Space Nebula:</strong> سديم فضائي مع بنفسجي عميق وسماوي نيون -
                احترافي وغامض
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Emerald Crystal:</strong> كريستال زمردي مع ليموني وذهبي - غني وفاخر
                مع تشبع عالي
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Sunset Aurora:</strong> مسرح نهر الغروب مع تدرجات رمادي وأزرق مسماوي
                - هادئ وجميل
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Mint Frost:</strong> ثلج سبلي مع تدرجات أخضر نعناع وأبيض - نقي وساحر
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Royal Purple:</strong> برج الرموز الأرجواني مع تدرجات برج وبرتقالي -
                ملكي وجميل
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Crimson Nights:</strong> ليل مطحون مع تدرجات قرمانية وأحمر دموي -
                ملكي وغامض
              </span>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Iridescent Ocean:</strong> محيط متلألئ مع تيركواز وأزرق داكن - هادئ
                وعميق مع انكسار ضوئي
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Vibrant Cyberpunk:</strong> سايبربانك مع قرمزي وأزرق كهربائي - حدود
                متحركة ومستقبلي
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="mt-1 text-accent">•</span>
              <span className="text-muted-foreground">
                <strong className="text-foreground">Volcanic Flare:</strong> لهب بركاني مع أحمر دموي وبرتقالي - مكثف مع
                توهج حراري
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="mb-2 font-semibold text-foreground">مميزات التصميم المتقدم:</h4>
          <div className="grid gap-2 text-sm text-muted-foreground md:grid-cols-3">
            <div>✨ Mesh Gradients متحركة</div>
            <div>🎨 تدرجات ألوان 3-4 محطات</div>
            <div>💎 تأثيرات زجاجية متعددة الطبقات</div>
            <div>🌟 توهج ديناميكي عند التمرير</div>
            <div>🔄 حدود متحركة (Cyberpunk)</div>
            <div>💧 انكسار ضوئي (Ocean)</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function getThemePreviewGradient(themeName: ThemeName): string {
  switch (themeName) {
    case "holographic-soft":
      return "linear-gradient(135deg, oklch(0.98 0.04 270) 0%, oklch(0.92 0.12 285) 25%, oklch(0.88 0.15 240) 50%, oklch(0.96 0.06 260) 100%)"
    case "deep-space":
      return "linear-gradient(135deg, oklch(0.08 0.02 280) 0%, oklch(0.15 0.15 285) 33%, oklch(0.12 0.08 270) 66%, oklch(0.18 0.12 195) 100%)"
    case "emerald-crystal":
      return "linear-gradient(135deg, oklch(0.12 0.08 155) 0%, oklch(0.2 0.18 150) 33%, oklch(0.25 0.22 160) 66%, oklch(0.3 0.15 100) 100%)"
    case "iridescent-ocean":
      return "linear-gradient(135deg, oklch(0.1 0.06 235) 0%, oklch(0.18 0.16 240) 33%, oklch(0.22 0.2 185) 66%, oklch(0.15 0.12 220) 100%)"
    case "vibrant-cyberpunk":
      return "linear-gradient(135deg, oklch(0.09 0.06 295) 0%, oklch(0.16 0.2 320) 33%, oklch(0.14 0.18 285) 66%, oklch(0.2 0.22 240) 100%)"
    case "volcanic-flare":
      return "linear-gradient(135deg, oklch(0.11 0.06 25) 0%, oklch(0.18 0.2 25) 33%, oklch(0.22 0.24 15) 66%, oklch(0.26 0.18 45) 100%)"
    case "sunset-aurora":
      return "linear-gradient(135deg, oklch(0.13 0.06 35) 0%, oklch(0.22 0.22 355) 33%, oklch(0.28 0.18 15) 66%, oklch(0.32 0.16 65) 100%)"
    case "mint-frost":
      return "linear-gradient(135deg, oklch(0.95 0.04 165) 0%, oklch(0.88 0.14 170) 33%, oklch(0.82 0.18 175) 66%, oklch(0.90 0.10 200) 100%)"
    case "royal-purple":
      return "linear-gradient(135deg, oklch(0.10 0.08 295) 0%, oklch(0.18 0.24 300) 33%, oklch(0.22 0.20 285) 66%, oklch(0.26 0.14 75) 100%)"
    case "crimson-nights":
      return "linear-gradient(135deg, oklch(0.12 0.08 355) 0%, oklch(0.20 0.22 350) 33%, oklch(0.24 0.18 340) 66%, oklch(0.28 0.16 15) 100%)"
    default:
      return "linear-gradient(135deg, oklch(0.98 0.04 270) 0%, oklch(0.96 0.06 260) 100%)"
  }
}
