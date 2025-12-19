"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Settings, Save, RotateCcw, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { platformSettingsService, type PlatformSettings } from "@/lib/platform-settings"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [settings, setSettings] = useState<PlatformSettings>(platformSettingsService.getSettings())
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const unsubscribe = platformSettingsService.subscribeToChanges(setSettings)
    return unsubscribe
  }, [])

  const handleSave = () => {
    setLoading(true)
    try {
      platformSettingsService.updateSettings(settings)
      toast({
        title: "تم حفظ الإعدادات",
        description: "تم تحديث إعدادات المنصة بنجاح وتطبيقها على جميع الصفحات",
        duration: 3000,
      })
    } catch (error) {
      toast({
        title: "حدث خطأ",
        description: "فشل حفظ الإعدادات، يرجى المحاولة مرة أخرى",
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  const handleReset = () => {
    const defaults = platformSettingsService.resetToDefaults()
    setSettings(defaults)
    toast({
      title: "تم استعادة الإعدادات الافتراضية",
      description: "تم إعادة تعيين جميع الإعدادات إلى القيم الافتراضية",
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">إعدادات المنصة</h1>
            <p className="text-muted-foreground">إدارة معلومات وهوية المنصة</p>
          </div>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 h-5 w-5 text-primary" />
            <div className="flex-1">
              <h3 className="mb-1 font-semibold text-foreground">تحديث الإعدادات العامة</h3>
              <p className="text-sm text-muted-foreground">
                التغييرات ستظهر فوراً في جميع صفحات المنصة بما في ذلك الهيدر والفوتر
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card p-8 shadow-lg"
      >
        <div className="space-y-6">
          {/* Platform Name in Arabic */}
          <div className="space-y-2">
            <Label htmlFor="nameAr" className="text-base font-semibold">
              اسم المنصة (بالعربي)
            </Label>
            <Input
              id="nameAr"
              value={settings.nameAr}
              onChange={(e) => setSettings({ ...settings, nameAr: e.target.value })}
              placeholder="أكاديميا"
              className="text-lg"
              dir="rtl"
            />
            <p className="text-sm text-muted-foreground">الاسم الذي سيظهر في الهيدر والصفحات</p>
          </div>

          {/* Platform Name in English */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-semibold">
              اسم المنصة (بالإنجليزي)
            </Label>
            <Input
              id="name"
              value={settings.name}
              onChange={(e) => setSettings({ ...settings, name: e.target.value })}
              placeholder="Academia"
              className="text-lg"
            />
            <p className="text-sm text-muted-foreground">النسخة الإنجليزية من اسم المنصة</p>
          </div>

          {/* Logo Letter */}
          <div className="space-y-2">
            <Label htmlFor="logo" className="text-base font-semibold">
              حرف اللوجو
            </Label>
            <Input
              id="logo"
              value={settings.logo}
              onChange={(e) => setSettings({ ...settings, logo: e.target.value.slice(0, 3) })}
              placeholder="A"
              maxLength={3}
              className="text-lg font-bold"
            />
            <p className="text-sm text-muted-foreground">حرف أو حرفين يظهران في أيقونة المنصة (حد أقصى 3 أحرف)</p>
          </div>

          {/* Description in Arabic */}
          <div className="space-y-2">
            <Label htmlFor="descriptionAr" className="text-base font-semibold">
              وصف المنصة (بالعربي)
            </Label>
            <Input
              id="descriptionAr"
              value={settings.descriptionAr}
              onChange={(e) => setSettings({ ...settings, descriptionAr: e.target.value })}
              placeholder="منصة مشاركة المعرفة الأكاديمية"
              className="text-base"
              dir="rtl"
            />
          </div>

          {/* Description in English */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-semibold">
              وصف المنصة (بالإنجليزي)
            </Label>
            <Input
              id="description"
              value={settings.description}
              onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              placeholder="Academic Knowledge Sharing Platform"
              className="text-base"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-base font-semibold">
              البريد الإلكتروني
            </Label>
            <Input
              id="email"
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              placeholder="support@academia.edu"
              className="text-base"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base font-semibold">
              رقم الهاتف
            </Label>
            <Input
              id="phone"
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              placeholder="+1234567890"
              className="text-base"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button onClick={handleSave} disabled={loading} className="flex-1 gap-2" size="lg">
              <Save className="h-5 w-5" />
              {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
            </Button>
            <Button onClick={handleReset} variant="outline" size="lg" className="gap-2 bg-transparent">
              <RotateCcw className="h-5 w-5" />
              استعادة الافتراضي
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-border bg-muted/50 p-6"
      >
        <h3 className="mb-4 text-lg font-semibold text-foreground">معاينة</h3>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xl font-bold text-primary-foreground">
            {settings.logo}
          </div>
          <div>
            <p className="font-heading text-xl font-bold text-foreground">{settings.nameAr}</p>
            <p className="text-sm text-muted-foreground">{settings.descriptionAr}</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
