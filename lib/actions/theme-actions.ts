"use server"

import { db } from "@/lib/database"
import type { ThemeName } from "@/lib/themes"

export async function getActiveTheme(): Promise<ThemeName> {
  const theme = await db.getThemeSetting()
  return theme as ThemeName
}

export async function updateTheme(theme: ThemeName): Promise<{ success: boolean; error?: string }> {
  try {
    await db.updateThemeSetting(theme)
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "حدث خطأ في تحديث الثيم",
    }
  }
}
