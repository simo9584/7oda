"use client"

import { useState, useEffect } from "react"
import { User, Mail, Lock, Save, Upload, Eye, EyeOff, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { authService, type User as AuthUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [name, setName] = useState("")
  const [avatar, setAvatar] = useState("")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      router.push("/")
      return
    }
    setUser(currentUser)
    setName(currentUser.name)
    setAvatar(currentUser.avatar || "")
  }, [router])

  const handleUpdateProfile = async () => {
    setIsLoading(true)
    try {
      const result = await authService.updateProfile({ name, avatar })
      if (result.success) {
        setUser(result.user!)
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تحديث معلومات الحساب",
        })
      } else {
        toast({
          title: "خطأ",
          description: result.error,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التحديث",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "خطأ",
        description: "كلمتا المرور غير متطابقتين",
        variant: "destructive",
      })
      return
    }

    if (newPassword.length < 6) {
      toast({
        title: "خطأ",
        description: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const result = await authService.updatePassword(currentPassword, newPassword)
      if (result.success) {
        toast({
          title: "تم التحديث بنجاح",
          description: "تم تغيير كلمة المرور",
        })
        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")
      } else {
        toast({
          title: "خطأ",
          description: result.error,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تغيير كلمة المرور",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background py-6 md:py-12">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="space-y-4 md:space-y-6">
          {/* Header */}
          <Card className="rounded-xl p-4 md:rounded-2xl md:p-6">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground md:h-16 md:w-16 md:text-3xl">
                {avatar || user.name.charAt(0)}
              </div>
              <div className="text-center sm:text-right">
                <h1 className="text-xl font-bold text-foreground md:text-2xl">{user.name}</h1>
                <p className="text-sm text-muted-foreground md:text-base">{user.email}</p>
                <div className="mt-1 flex items-center justify-center gap-2 sm:justify-start">
                  <Shield className="h-3 w-3 text-primary md:h-4 md:w-4" />
                  <span className="text-xs text-muted-foreground md:text-sm">
                    {user.role === "super_admin" ? "مدير عام" : user.role === "admin" ? "مشرف" : "مستخدم"}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Profile Information */}
          <Card className="rounded-xl p-4 md:rounded-2xl md:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground md:mb-6 md:text-xl">
              <User className="h-4 w-4 md:h-5 md:w-5" />
              معلومات الحساب
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-foreground md:text-base">
                  الاسم
                </Label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="اسمك"
                    className="h-10 pr-10 text-sm md:h-11 md:text-base"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="avatar" className="text-sm text-foreground md:text-base">
                  الصورة الرمزية (إيموجي)
                </Label>
                <div className="relative">
                  <Upload className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input
                    id="avatar"
                    type="text"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value.slice(0, 2))}
                    placeholder="😊"
                    maxLength={2}
                    className="h-10 pr-10 text-sm md:h-11 md:text-base"
                  />
                </div>
                <p className="text-xs text-muted-foreground">اختر إيموجي واحد أو اثنين</p>
              </div>

              <div className="space-y-2">
                <Label className="text-sm text-foreground md:text-base">البريد الإلكتروني</Label>
                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input value={user.email} disabled className="h-10 bg-muted pr-10 text-sm md:h-11 md:text-base" />
                </div>
                <p className="text-xs text-muted-foreground">لا يمكن تغيير البريد الإلكتروني</p>
              </div>

              <Button onClick={handleUpdateProfile} disabled={isLoading} className="w-full gap-2" size="sm">
                <Save className="h-4 w-4" />
                {isLoading ? "جاري الحفظ..." : "حفظ التغييرات"}
              </Button>
            </div>
          </Card>

          {/* Change Password */}
          <Card className="rounded-xl p-4 md:rounded-2xl md:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground md:mb-6 md:text-xl">
              <Lock className="h-4 w-4 md:h-5 md:w-5" />
              تغيير كلمة المرور
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password" className="text-sm text-foreground md:text-base">
                  كلمة المرور الحالية
                </Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input
                    id="current-password"
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-10 px-10 text-sm md:h-11 md:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                      <Eye className="h-4 w-4 md:h-5 md:w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password" className="text-sm text-foreground md:text-base">
                  كلمة المرور الجديدة
                </Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input
                    id="new-password"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-10 px-10 text-sm md:h-11 md:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                      <Eye className="h-4 w-4 md:h-5 md:w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-sm text-foreground md:text-base">
                  تأكيد كلمة المرور
                </Label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground md:h-5 md:w-5" />
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-10 px-10 text-sm md:h-11 md:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 md:h-5 md:w-5" />
                    ) : (
                      <Eye className="h-4 w-4 md:h-5 md:w-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                onClick={handleUpdatePassword}
                disabled={isLoading}
                className="w-full gap-2 bg-transparent"
                variant="outline"
                size="sm"
              >
                <Lock className="h-4 w-4" />
                {isLoading ? "جاري التحديث..." : "تحديث كلمة المرور"}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
