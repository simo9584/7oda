"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import {
  FileUp,
  Home,
  LayoutDashboard,
  Mail,
  FolderOpen,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Settings,
  Search,
  Bookmark,
  Trophy,
  Award,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authService, type User as AuthUser } from "@/lib/auth"
import { AuthDialog } from "@/components/auth-dialog"
import { useToast } from "@/hooks/use-toast"
import { platformSettingsService, type PlatformSettings } from "@/lib/platform-settings"
import { NotificationBell } from "@/components/notification-bell"
import { UserPointsBadge } from "@/components/user-points-badge"

export function Navbar() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(platformSettingsService.getSettings())
  const { toast } = useToast()

  useEffect(() => {
    setUser(authService.getCurrentUser())
    const unsubscribe = platformSettingsService.subscribeToChanges(setPlatformSettings)
    return unsubscribe
  }, [])

  const handleLogout = () => {
    authService.logout()
    setUser(null)
    toast({
      title: "تم تسجيل الخروج",
      description: "نراك قريباً",
    })
    window.location.href = "/"
  }

  const openAuthDialog = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthDialog(true)
  }

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-3 md:h-20 md:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2 transition-all md:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-xl text-primary-foreground transition-transform group-hover:scale-105 md:h-11 md:w-11 md:text-2xl">
              {platformSettings.logo}
            </div>
            <span className="font-heading text-xl font-normal tracking-tight text-foreground md:text-2xl lg:text-3xl">
              {platformSettings.nameAr}
            </span>
          </Link>

          <div className="flex items-center gap-1 md:gap-2">
            <Link href="/upload">
              <Button
                size="sm"
                className="gap-1 bg-primary px-3 text-sm text-primary-foreground hover:bg-primary/90 md:gap-2 md:px-6 md:text-base"
              >
                <FileUp className="h-4 w-4" />
                <span className="hidden sm:inline">رفع</span>
              </Button>
            </Link>

            {user && (
              <>
                <NotificationBell />
                <UserPointsBadge />
              </>
            )}

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1 px-2 md:gap-2 md:px-3">
                    {user.avatar ? (
                      <span className="text-base md:text-lg">{user.avatar}</span>
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                    <span className="hidden md:inline">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/" className="cursor-pointer">
                      <Home className="ml-2 h-4 w-4" />
                      الرئيسية
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/browse" className="cursor-pointer">
                      <Search className="ml-2 h-4 w-4" />
                      تصفح الملفات
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/study-groups" className="cursor-pointer">
                      <Users className="ml-2 h-4 w-4" />
                      المجموعات الدراسية
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/bookmarks" className="cursor-pointer">
                      <Bookmark className="ml-2 h-4 w-4" />
                      المفضلة
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/my-files" className="cursor-pointer">
                      <FolderOpen className="ml-2 h-4 w-4" />
                      ملفاتي
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/achievements" className="cursor-pointer">
                      <Award className="ml-2 h-4 w-4" />
                      الإنجازات
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/leaderboard" className="cursor-pointer">
                      <Trophy className="ml-2 h-4 w-4" />
                      لوحة الصدارة
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/contact" className="cursor-pointer">
                      <Mail className="ml-2 h-4 w-4" />
                      الدعم الفني
                    </Link>
                  </DropdownMenuItem>
                  {(user.role === "admin" || user.role === "super_admin") && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin" className="cursor-pointer">
                          <LayoutDashboard className="ml-2 h-4 w-4" />
                          لوحة التحكم
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <Settings className="ml-2 h-4 w-4" />
                      إعدادات الحساب
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="ml-2 h-4 w-4" />
                    تسجيل الخروج
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openAuthDialog("login")}
                  className="gap-1 px-2 text-sm md:gap-2 md:px-3 md:text-base"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">دخول</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openAuthDialog("signup")}
                  className="gap-1 px-2 text-sm md:gap-2 md:px-3 md:text-base"
                >
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">تسجيل</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <AuthDialog
        isOpen={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        defaultMode={authMode}
        onSuccess={() => setUser(authService.getCurrentUser())}
      />
    </>
  )
}
