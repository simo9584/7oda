"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { HardDrive, AlertTriangle, AlertCircle, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { StorageStats } from "@/lib/database"

export function StorageMonitor() {
  const [stats, setStats] = useState<StorageStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadStorageStats()
  }, [])

  const loadStorageStats = async () => {
    try {
      const response = await fetch("/api/storage/stats")
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("[v0] Failed to load storage stats:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  if (isLoading || !stats) {
    return (
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="animate-pulse">
          <div className="h-4 w-32 rounded bg-muted" />
          <div className="mt-4 h-2 rounded bg-muted" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Storage Alert */}
      {stats.warningLevel !== "normal" && (
        <Alert variant={stats.warningLevel === "critical" ? "destructive" : "default"}>
          {stats.warningLevel === "critical" ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <AlertTriangle className="h-4 w-4" />
          )}
          <AlertTitle>
            {stats.warningLevel === "critical"
              ? "تحذير حرج: مساحة التخزين ممتلئة تقريباً!"
              : "تحذير: مساحة التخزين منخفضة"}
          </AlertTitle>
          <AlertDescription>
            {stats.warningLevel === "critical"
              ? "المساحة المتبقية أقل من 5%. يجب حذف ملفات قديمة فوراً لتجنب توقف رفع الملفات الجديدة."
              : "المساحة المتبقية أقل من 20%. يُنصح بمراجعة وحذف الملفات غير الضرورية."}
          </AlertDescription>
        </Alert>
      )}

      {/* Storage Stats Card */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-md">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardDrive className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">مراقبة التخزين</h3>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              stats.warningLevel === "critical"
                ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200"
                : stats.warningLevel === "warning"
                  ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200"
                  : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
            }`}
          >
            {stats.warningLevel === "critical" ? "حرج" : stats.warningLevel === "warning" ? "تحذير" : "طبيعي"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-muted-foreground">المستخدم</span>
            <span className="font-medium text-foreground">{stats.usagePercentage.toFixed(1)}%</span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(stats.usagePercentage, 100)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full ${
                stats.warningLevel === "critical"
                  ? "bg-gradient-to-r from-red-500 to-red-600"
                  : stats.warningLevel === "warning"
                    ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                    : "bg-gradient-to-r from-green-500 to-emerald-500"
              }`}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">المساحة المستخدمة</p>
            <p className="text-xl font-bold text-foreground">{formatBytes(stats.totalSize)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">المساحة المتبقية</p>
            <p className="text-xl font-bold text-foreground">{formatBytes(stats.remainingSpace)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">عدد الملفات</p>
            <p className="text-xl font-bold text-foreground">{stats.filesCount.toLocaleString("ar-EG")}</p>
          </div>
        </div>

        {/* Cleanup Button */}
        {stats.warningLevel !== "normal" && (
          <div className="mt-4 flex justify-end">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Trash2 className="h-4 w-4" />
              إدارة الملفات القديمة
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
