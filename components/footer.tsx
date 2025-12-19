"use client"

import { useEffect, useState } from "react"
import { platformSettingsService, type PlatformSettings } from "@/lib/platform-settings"

export function Footer() {
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(platformSettingsService.getSettings())

  useEffect(() => {
    const unsubscribe = platformSettingsService.subscribeToChanges(setPlatformSettings)
    return unsubscribe
  }, [])

  return (
    <footer className="border-t border-border bg-secondary/30 py-8 md:py-10">
      <div className="container mx-auto px-4 text-center text-muted-foreground md:px-6 lg:px-8">
        <p className="mb-2 text-sm font-medium md:text-base">
          {platformSettings.nameAr} - {platformSettings.descriptionAr}
        </p>
        <p className="text-xs md:text-sm">جميع الملفات المرفوعة تخضع للمراجعة قبل النشر لضمان الجودة</p>
      </div>
    </footer>
  )
}
