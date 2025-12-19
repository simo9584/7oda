"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Clock,
  FileCheck,
  Settings,
  Home,
  BookOpen,
  Mail,
  UsersIcon,
  Palette,
  Users,
  Activity,
  BarChart3,
  Megaphone,
  Database,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "نظرة عامة", href: "/admin", icon: LayoutDashboard },
  { name: "الملفات المعلقة", href: "/admin/pending", icon: Clock },
  { name: "جميع الملفات", href: "/admin/files", icon: FileCheck },
  { name: "إدارة المواد", href: "/admin/subjects", icon: BookOpen },
  { name: "مجموعات الدراسة", href: "/admin/study-groups", icon: Users },
  { name: "رسائل الدعم", href: "/admin/support", icon: Mail },
  { name: "المشرفين", href: "/admin/admins", icon: UsersIcon },
  { name: "التحليلات والإحصائيات", href: "/admin/analytics", icon: BarChart3 },
  { name: "سجل النشاطات", href: "/admin/activity", icon: Activity },
  { name: "إدارة الإعلانات", href: "/admin/ads", icon: Megaphone },
  { name: "النسخ الاحتياطي", href: "/admin/backup", icon: Database },
  { name: "الثيمات", href: "/admin/theme", icon: Palette },
  { name: "الإعدادات", href: "/admin/settings", icon: Settings },
]

interface AdminSidebarProps {
  onNavigate?: () => void
}

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="w-full border-l border-border bg-muted/30 lg:sticky lg:top-16 lg:w-64">
      <div className="p-6">
        <div className="mb-6 hidden items-center gap-3 lg:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            🛡️
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">لوحة الإدارة</h2>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="truncate">{item.name}</span>
              </Link>
            )
          })}

          <Link
            href="/"
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
          >
            <Home className="h-5 w-5 shrink-0" />
            <span className="truncate">العودة للموقع</span>
          </Link>
        </nav>
      </div>
    </aside>
  )
}
