"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Database, Download, Upload, AlertTriangle, CheckCircle2, Clock, HardDrive } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/hooks/use-toast"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

interface Backup {
  id: string
  filename: string
  size: number
  createdAt: Date
  type: "manual" | "automatic"
}

export default function BackupPage() {
  const [backups, setBackups] = useState<Backup[]>([
    {
      id: "1",
      filename: "backup-2024-01-15.sql",
      size: 15728640,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      type: "automatic",
    },
    {
      id: "2",
      filename: "backup-2024-01-10-manual.sql",
      size: 14680064,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      type: "manual",
    },
  ])
  const [creating, setCreating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [restoring, setRestoring] = useState(false)

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const handleCreateBackup = async () => {
    setCreating(true)
    setProgress(0)

    // Simulate backup creation with progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    try {
      // Call backup API
      const response = await fetch("/api/admin/backup", {
        method: "POST",
      })

      if (!response.ok) throw new Error()

      const data = await response.json()

      // Add new backup to list
      const newBackup: Backup = {
        id: Date.now().toString(),
        filename: data.filename,
        size: data.size,
        createdAt: new Date(),
        type: "manual",
      }

      setBackups([newBackup, ...backups])

      toast({
        title: "تم إنشاء النسخة الاحتياطية",
        description: "تم إنشاء النسخة الاحتياطية وحفظها بنجاح",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل إنشاء النسخة الاحتياطية",
        variant: "destructive",
      })
    } finally {
      setTimeout(() => {
        setCreating(false)
        setProgress(0)
      }, 500)
    }
  }

  const handleDownloadBackup = async (backup: Backup) => {
    try {
      const response = await fetch(`/api/admin/backup/${backup.id}`)
      if (!response.ok) throw new Error()

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = backup.filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)

      toast({
        title: "جاري التحميل",
        description: "تم بدء تحميل النسخة الاحتياطية",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل تحميل النسخة الاحتياطية",
        variant: "destructive",
      })
    }
  }

  const handleRestoreBackup = async (backup: Backup) => {
    const confirmed = window.confirm("هل أنت متأكد من استعادة هذه النسخة؟ سيتم استبدال جميع البيانات الحالية.")

    if (!confirmed) return

    setRestoring(true)

    try {
      const response = await fetch(`/api/admin/backup/${backup.id}/restore`, {
        method: "POST",
      })

      if (!response.ok) throw new Error()

      toast({
        title: "تم الاستعادة",
        description: "تم استعادة النسخة الاحتياطية بنجاح",
      })

      // Reload page after restore
      setTimeout(() => {
        window.location.reload()
      }, 2000)
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل استعادة النسخة الاحتياطية",
        variant: "destructive",
      })
    } finally {
      setRestoring(false)
    }
  }

  const handleDeleteBackup = async (backupId: string) => {
    const confirmed = window.confirm("هل أنت متأكد من حذف هذه النسخة الاحتياطية؟")

    if (!confirmed) return

    try {
      const response = await fetch(`/api/admin/backup/${backupId}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error()

      setBackups(backups.filter((b) => b.id !== backupId))

      toast({
        title: "تم الحذف",
        description: "تم حذف النسخة الاحتياطية",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حذف النسخة الاحتياطية",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="container mx-auto max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">النسخ الاحتياطي</h1>
          <p className="text-muted-foreground">إدارة النسخ الاحتياطية لقاعدة البيانات</p>
        </div>
        <Button onClick={handleCreateBackup} disabled={creating} size="lg" className="gap-2">
          <Database className="h-5 w-5" />
          {creating ? "جاري الإنشاء..." : "إنشاء نسخة احتياطية"}
        </Button>
      </div>

      {creating && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">جاري إنشاء النسخة الاحتياطية...</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          يُنصح بإنشاء نسخة احتياطية بشكل دوري لحماية بياناتك. قم بتخزين النسخ الاحتياطية في مكان آمن خارج السيرفر.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">النسخ المتاحة</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backups.length}</div>
            <p className="text-xs text-muted-foreground">نسخة احتياطية</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المساحة المستخدمة</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatSize(backups.reduce((sum, b) => sum + b.size, 0))}</div>
            <p className="text-xs text-muted-foreground">إجمالي حجم النسخ</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">آخر نسخة</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {backups.length > 0
                ? formatDistanceToNow(backups[0].createdAt, { addSuffix: true, locale: ar })
                : "لا توجد"}
            </div>
            <p className="text-xs text-muted-foreground">منذ آخر نسخة احتياطية</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>النسخ الاحتياطية المحفوظة</CardTitle>
          <CardDescription>يمكنك تحميل أو استعادة أو حذف النسخ الاحتياطية</CardDescription>
        </CardHeader>
        <CardContent>
          {backups.length === 0 ? (
            <div className="text-center py-12">
              <Database className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا توجد نسخ احتياطية حتى الآن</p>
              <p className="text-sm text-muted-foreground mt-2">ابدأ بإنشاء نسخة احتياطية جديدة</p>
            </div>
          ) : (
            <div className="space-y-4">
              {backups.map((backup, index) => (
                <motion.div
                  key={backup.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Database className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{backup.filename}</p>
                        <Badge variant={backup.type === "manual" ? "default" : "secondary"} className="text-xs">
                          {backup.type === "manual" ? "يدوي" : "تلقائي"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span>{formatSize(backup.size)}</span>
                        <span>•</span>
                        <span>{formatDistanceToNow(backup.createdAt, { addSuffix: true, locale: ar })}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleDownloadBackup(backup)} className="gap-2">
                      <Download className="h-4 w-4" />
                      تحميل
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRestoreBackup(backup)}
                      disabled={restoring}
                      className="gap-2"
                    >
                      <Upload className="h-4 w-4" />
                      استعادة
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteBackup(backup.id)}
                      className="gap-2 text-destructive hover:text-destructive"
                    >
                      حذف
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>النسخ الاحتياطي التلقائي</CardTitle>
          <CardDescription>يتم إنشاء نسخ احتياطية تلقائية بشكل دوري</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">النسخ الاحتياطي اليومي</p>
                  <p className="text-sm text-muted-foreground">يتم تلقائياً كل يوم في الساعة 3:00 صباحاً</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                مفعل
              </Badge>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium">الاحتفاظ بالنسخ</p>
                  <p className="text-sm text-muted-foreground">يتم الاحتفاظ بآخر 7 نسخ تلقائية</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                مفعل
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
