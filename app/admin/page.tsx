import { db } from "@/lib/database"
import { StatsOverview } from "@/components/admin/stats-overview"
import { StorageMonitor } from "@/components/admin/storage-monitor"
import { FileCheck, TrendingUp, Clock } from "lucide-react"

export default async function AdminDashboardPage() {
  const [stats, recentFiles, pendingFiles] = await Promise.all([
    db.getStats(),
    db.getFiles({ status: "approved" }),
    db.getFiles({ status: "pending" }),
  ])

  const recentApproved = recentFiles.slice(0, 5)

  return (
    <div className="container mx-auto max-w-7xl">
      <div className="mb-6 md:mb-8">
        <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">لوحة التحكم</h1>
        <p className="text-sm text-muted-foreground md:text-base">نظرة عامة على نشاط المنصة</p>
      </div>

      <StatsOverview stats={stats} />

      <div className="mt-6 md:mt-8">
        <StorageMonitor />
      </div>

      <div className="mt-6 grid gap-4 md:mt-8 md:gap-6 lg:grid-cols-2">
        {/* Recent Approved Files */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-md md:p-6">
          <div className="mb-4 flex items-center gap-2">
            <FileCheck className="h-5 w-5 shrink-0 text-green-600" />
            <h2 className="text-lg font-bold text-foreground md:text-xl">آخر الملفات المقبولة</h2>
          </div>

          {recentApproved.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">لا توجد ملفات مقبولة بعد</p>
          ) : (
            <div className="space-y-3">
              {recentApproved.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-foreground">{file.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(file.createdAt).toLocaleDateString("ar-EG")}
                    </p>
                  </div>
                  <span className="self-start rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-900 dark:text-green-200">
                    مقبول
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Review */}
        <div className="rounded-xl border border-border bg-card p-4 shadow-md md:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 shrink-0 text-yellow-600" />
            <h2 className="text-lg font-bold text-foreground md:text-xl">تحتاج للمراجعة</h2>
          </div>

          {pendingFiles.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">لا توجد ملفات معلقة</p>
          ) : (
            <div className="space-y-3">
              {pendingFiles.slice(0, 5).map((file) => (
                <div
                  key={file.id}
                  className="flex flex-col gap-2 rounded-lg border border-border p-3 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-foreground">{file.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{file.uploaderEmail}</p>
                  </div>
                  <span className="self-start rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200">
                    معلق
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-4 md:p-6">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 shrink-0 text-primary" />
          <h3 className="text-base font-bold text-foreground md:text-lg">إحصائيات سريعة</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground md:text-sm">متوسط التحميلات لكل ملف</p>
            <p className="text-xl font-bold text-foreground md:text-2xl">
              {stats.totalFiles > 0 ? Math.round(stats.totalDownloads / stats.totalFiles) : 0}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground md:text-sm">ملفات هذا الأسبوع</p>
            <p className="text-xl font-bold text-foreground md:text-2xl">{stats.filesThisWeek}</p>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <p className="text-xs text-muted-foreground md:text-sm">معدل القبول</p>
            <p className="text-xl font-bold text-foreground md:text-2xl">
              {stats.totalFiles + stats.pendingFiles > 0
                ? Math.round((stats.totalFiles / (stats.totalFiles + stats.pendingFiles)) * 100)
                : 0}
              %
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
