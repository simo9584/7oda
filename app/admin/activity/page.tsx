"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Activity, User, FileText, Download, Upload, Settings, Trash2, Edit, Eye, Filter } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

interface ActivityLog {
  id: string
  userId?: string
  userEmail?: string
  action: string
  entityType?: string
  entityId?: string
  details?: string
  ipAddress?: string
  createdAt: Date
}

const actionIcons: Record<string, any> = {
  file_upload: Upload,
  file_download: Download,
  file_delete: Trash2,
  file_approve: FileText,
  file_reject: FileText,
  user_login: User,
  user_register: User,
  settings_update: Settings,
  subject_create: FileText,
  subject_update: Edit,
  subject_delete: Trash2,
  review_create: Edit,
  comment_create: Edit,
  file_view: Eye,
}

const actionLabels: Record<string, string> = {
  file_upload: "رفع ملف",
  file_download: "تحميل ملف",
  file_delete: "حذف ملف",
  file_approve: "قبول ملف",
  file_reject: "رفض ملف",
  user_login: "تسجيل دخول",
  user_register: "تسجيل جديد",
  settings_update: "تحديث الإعدادات",
  subject_create: "إضافة مادة",
  subject_update: "تحديث مادة",
  subject_delete: "حذف مادة",
  review_create: "إضافة مراجعة",
  comment_create: "إضافة تعليق",
  file_view: "مشاهدة ملف",
}

const actionColors: Record<string, string> = {
  file_upload: "bg-blue-100 text-blue-700 border-blue-200",
  file_download: "bg-green-100 text-green-700 border-green-200",
  file_delete: "bg-red-100 text-red-700 border-red-200",
  file_approve: "bg-green-100 text-green-700 border-green-200",
  file_reject: "bg-red-100 text-red-700 border-red-200",
  user_login: "bg-purple-100 text-purple-700 border-purple-200",
  user_register: "bg-purple-100 text-purple-700 border-purple-200",
  settings_update: "bg-orange-100 text-orange-700 border-orange-200",
  subject_create: "bg-blue-100 text-blue-700 border-blue-200",
  subject_update: "bg-yellow-100 text-yellow-700 border-yellow-200",
  subject_delete: "bg-red-100 text-red-700 border-red-200",
  review_create: "bg-cyan-100 text-cyan-700 border-cyan-200",
  comment_create: "bg-cyan-100 text-cyan-700 border-cyan-200",
  file_view: "bg-gray-100 text-gray-700 border-gray-200",
}

export default function ActivityLogPage() {
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>("all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetchActivities()
  }, [filter])

  const fetchActivities = async () => {
    try {
      const response = await fetch(`/api/admin/activity?filter=${filter}`)
      const data = await response.json()
      setActivities(data.activities || [])
    } catch (error) {
      console.error("Failed to fetch activities:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredActivities = activities.filter((activity) => {
    if (!search) return true
    const searchLower = search.toLowerCase()
    return (
      activity.userEmail?.toLowerCase().includes(searchLower) ||
      activity.action.toLowerCase().includes(searchLower) ||
      activity.details?.toLowerCase().includes(searchLower)
    )
  })

  const activityCounts = {
    total: activities.length,
    uploads: activities.filter((a) => a.action === "file_upload").length,
    downloads: activities.filter((a) => a.action === "file_download").length,
    users: new Set(activities.map((a) => a.userEmail)).size,
  }

  if (loading) {
    return (
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center justify-center h-96">
          <div className="text-lg">جاري التحميل...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">سجل النشاطات</h1>
        <p className="text-muted-foreground">متابعة جميع الأنشطة والعمليات في المنصة</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي النشاطات</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activityCounts.total}</div>
            <p className="text-xs text-muted-foreground">نشاط مسجل</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الرفوعات</CardTitle>
            <Upload className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activityCounts.uploads}</div>
            <p className="text-xs text-muted-foreground">ملف مرفوع</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">التحميلات</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activityCounts.downloads}</div>
            <p className="text-xs text-muted-foreground">ملف تم تحميله</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المستخدمون النشطون</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activityCounts.users}</div>
            <p className="text-xs text-muted-foreground">مستخدم نشط</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>جميع النشاطات</CardTitle>
              <CardDescription>سجل شامل لجميع العمليات في المنصة</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative w-64">
                <Input
                  placeholder="بحث في النشاطات..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-8"
                />
                <Filter className="absolute right-2 top-3 h-4 w-4 text-muted-foreground" />
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع النشاطات</SelectItem>
                  <SelectItem value="files">الملفات</SelectItem>
                  <SelectItem value="users">المستخدمون</SelectItem>
                  <SelectItem value="settings">الإعدادات</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <Activity className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">لا توجد نشاطات مسجلة</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredActivities.map((activity, index) => {
                const Icon = actionIcons[activity.action] || Activity
                const label = actionLabels[activity.action] || activity.action
                const colorClass = actionColors[activity.action] || "bg-gray-100 text-gray-700 border-gray-200"

                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-start gap-4 p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClass} flex-shrink-0`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className={colorClass}>
                          {label}
                        </Badge>
                        {activity.userEmail && (
                          <span className="text-sm font-medium text-foreground">{activity.userEmail}</span>
                        )}
                      </div>

                      {activity.details && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{activity.details}</p>
                      )}

                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {activity.ipAddress && <span>IP: {activity.ipAddress}</span>}
                        {activity.entityType && (
                          <span>
                            {activity.entityType === "file" && "ملف"}
                            {activity.entityType === "user" && "مستخدم"}
                            {activity.entityType === "subject" && "مادة"}
                          </span>
                        )}
                        <span>
                          {formatDistanceToNow(new Date(activity.createdAt), {
                            addSuffix: true,
                            locale: ar,
                          })}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
