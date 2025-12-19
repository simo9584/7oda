"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Plus, Shield, ShieldAlert, Mail, Calendar, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { authService, type User } from "@/lib/auth"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

export function AdminsList() {
  const [admins, setAdmins] = useState<User[]>([])
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    const adminList = authService.getAllAdmins()
    setAdmins(adminList)
  }, [])

  const getRoleInfo = (role: string) => {
    if (role === "super_admin") {
      return {
        icon: ShieldAlert,
        label: "مدير عام",
        color: "text-red-600 dark:text-red-400",
        bgColor: "bg-red-500/10",
      }
    }
    return {
      icon: Shield,
      label: "مشرف",
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground md:text-xl">المشرفون الحاليون ({admins.length})</h2>
          <p className="text-sm text-muted-foreground">قائمة بجميع المشرفين وصلاحياتهم</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="gap-2 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          إضافة مشرف
        </Button>
      </div>

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card p-5 md:p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-foreground">إضافة مشرف جديد</h3>
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="أدخل الاسم الكامل"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">الصلاحيات</label>
              <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30">
                <option value="admin">مشرف - يمكنه مراجعة الملفات والرد على الدعم</option>
                <option value="super_admin">مدير عام - صلاحيات كاملة</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" className="gap-2">
                <Plus className="h-4 w-4" />
                إضافة المشرف
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="bg-transparent">
                إلغاء
              </Button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid gap-4 md:gap-6">
        {admins.map((admin, index) => {
          const roleInfo = getRoleInfo(admin.role)
          const RoleIcon = roleInfo.icon

          return (
            <motion.div
              key={admin.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md"
            >
              <div className="p-5 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-foreground">{admin.name}</h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${roleInfo.bgColor} ${roleInfo.color}`}
                      >
                        <RoleIcon className="mb-0.5 inline h-3 w-3" /> {roleInfo.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground md:text-sm">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {admin.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        انضم{" "}
                        {formatDistanceToNow(admin.createdAt, {
                          addSuffix: true,
                          locale: ar,
                        })}
                      </span>
                    </div>

                    {admin.lastLogin && (
                      <p className="text-xs text-muted-foreground">
                        آخر تسجيل دخول:{" "}
                        {formatDistanceToNow(admin.lastLogin, {
                          addSuffix: true,
                          locale: ar,
                        })}
                      </p>
                    )}
                  </div>

                  {admin.role !== "super_admin" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="hidden sm:inline">حذف</span>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="rounded-lg border border-border bg-card p-5 md:p-6">
        <h3 className="mb-3 font-semibold text-foreground">الصلاحيات والأدوار</h3>
        <div className="space-y-3 text-sm">
          <div>
            <div className="mb-1 flex items-center gap-2 font-medium text-foreground">
              <ShieldAlert className="h-4 w-4 text-red-600" />
              مدير عام (Super Admin)
            </div>
            <p className="text-muted-foreground">
              صلاحيات كاملة: إدارة المشرفين، قبول ورفض الملفات، تعديل المواد، الرد على الدعم، الإعدادات الكاملة
            </p>
          </div>
          <div>
            <div className="mb-1 flex items-center gap-2 font-medium text-foreground">
              <Shield className="h-4 w-4 text-blue-600" />
              مشرف (Admin)
            </div>
            <p className="text-muted-foreground">
              صلاحيات محدودة: مراجعة وقبول/رفض الملفات، الرد على رسائل الدعم، عرض الإحصائيات
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
        <h3 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
          <Shield className="h-5 w-5 text-primary" />
          الحسابات المتاحة للتجربة
        </h3>
        <div className="space-y-4">
          <div>
            <p className="mb-1 text-sm font-medium text-foreground">المدير العام:</p>
            <div className="rounded-lg bg-background/60 p-3 font-mono text-sm">
              <p className="text-muted-foreground">البريد: admin@academia.com</p>
              <p className="text-muted-foreground">كلمة المرور: admin123</p>
            </div>
          </div>
          <div>
            <p className="mb-1 text-sm font-medium text-foreground">المشرفون:</p>
            <div className="space-y-2 rounded-lg bg-background/60 p-3 font-mono text-sm">
              <p className="text-muted-foreground">1. moderator1@academia.com / mod123</p>
              <p className="text-muted-foreground">2. moderator2@academia.com / mod123</p>
              <p className="text-muted-foreground">3. moderator3@academia.com / mod123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
