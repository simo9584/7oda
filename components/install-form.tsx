"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Check, Database, User, Settings, Mail } from "lucide-react"

interface InstallData {
  // Platform Settings
  platformName: string
  platformNameAr: string
  platformLogo: string
  // Admin Account
  adminName: string
  adminEmail: string
  adminPassword: string
  adminPasswordConfirm: string
  // SMTP Settings (Optional)
  smtpHost: string
  smtpPort: string
  smtpUser: string
  smtpPass: string
  smtpFrom: string
}

export function InstallForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState("platform")
  const [isLoading, setIsLoading] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  const [data, setData] = useState<InstallData>({
    platformName: "Zeitouna",
    platformNameAr: "الزيتونة",
    platformLogo: "🎓",
    adminName: "",
    adminEmail: "",
    adminPassword: "",
    adminPasswordConfirm: "",
    smtpHost: "",
    smtpPort: "587",
    smtpUser: "",
    smtpPass: "",
    smtpFrom: "",
  })

  const updateData = (field: keyof InstallData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  const validatePlatform = () => {
    if (!data.platformName || !data.platformNameAr) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      })
      return false
    }
    return true
  }

  const validateAdmin = () => {
    if (!data.adminName || !data.adminEmail || !data.adminPassword) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      })
      return false
    }
    if (data.adminPassword.length < 8) {
      toast({
        title: "خطأ",
        description: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
        variant: "destructive",
      })
      return false
    }
    if (data.adminPassword !== data.adminPasswordConfirm) {
      toast({
        title: "خطأ",
        description: "كلمتا المرور غير متطابقتين",
        variant: "destructive",
      })
      return false
    }
    if (!data.adminEmail.includes("@")) {
      toast({
        title: "خطأ",
        description: "البريد الإلكتروني غير صالح",
        variant: "destructive",
      })
      return false
    }
    return true
  }

  const handleNext = (current: string, next: string) => {
    let isValid = true
    if (current === "platform") {
      isValid = validatePlatform()
    } else if (current === "admin") {
      isValid = validateAdmin()
    }

    if (isValid) {
      setCompletedSteps((prev) => [...prev, current])
      setCurrentStep(next)
    }
  }

  const handleInstall = async () => {
    if (!validateAdmin()) return

    setIsLoading(true)

    try {
      const response = await fetch("/api/install", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "تم التثبيت بنجاح!",
          description: "سيتم توجيهك إلى الصفحة الرئيسية",
        })
        setTimeout(() => router.push("/"), 2000)
      } else {
        toast({
          title: "خطأ في التثبيت",
          description: result.error || "حدث خطأ غير متوقع",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Install error:", error)
      toast({
        title: "خطأ",
        description: "فشل الاتصال بالخادم",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-2">
      <Tabs value={currentStep} onValueChange={setCurrentStep}>
        <CardHeader className="pb-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="platform" className="gap-2" disabled={isLoading}>
              {completedSteps.includes("platform") ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Settings className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">المنصة</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="gap-2" disabled={isLoading}>
              {completedSteps.includes("admin") ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <User className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">الأدمن</span>
            </TabsTrigger>
            <TabsTrigger value="email" className="gap-2" disabled={isLoading}>
              {completedSteps.includes("email") ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">البريد</span>
            </TabsTrigger>
            <TabsTrigger value="finish" className="gap-2" disabled={isLoading}>
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">تثبيت</span>
            </TabsTrigger>
          </TabsList>
        </CardHeader>

        <CardContent>
          {/* Platform Settings */}
          <TabsContent value="platform" className="space-y-6">
            <div>
              <CardTitle className="text-xl mb-2">إعدادات المنصة</CardTitle>
              <CardDescription>قم بتخصيص اسم وشعار منصتك</CardDescription>
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="platformName">اسم المنصة (إنجليزي)</Label>
                  <Input
                    id="platformName"
                    value={data.platformName}
                    onChange={(e) => updateData("platformName", e.target.value)}
                    placeholder="Zeitouna"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="platformNameAr">اسم المنصة (عربي) *</Label>
                  <Input
                    id="platformNameAr"
                    value={data.platformNameAr}
                    onChange={(e) => updateData("platformNameAr", e.target.value)}
                    placeholder="الزيتونة"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="platformLogo">شعار المنصة (رمز تعبيري)</Label>
                <Input
                  id="platformLogo"
                  value={data.platformLogo}
                  onChange={(e) => updateData("platformLogo", e.target.value)}
                  placeholder="🎓"
                  className="text-2xl text-center"
                  maxLength={2}
                />
                <p className="text-xs text-muted-foreground">يمكنك استخدام أي رمز تعبيري كشعار</p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => handleNext("platform", "admin")}>التالي</Button>
            </div>
          </TabsContent>

          {/* Admin Account */}
          <TabsContent value="admin" className="space-y-6">
            <div>
              <CardTitle className="text-xl mb-2">حساب المدير</CardTitle>
              <CardDescription>أنشئ حساب المدير الرئيسي للمنصة</CardDescription>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adminName">الاسم الكامل *</Label>
                <Input
                  id="adminName"
                  value={data.adminName}
                  onChange={(e) => updateData("adminName", e.target.value)}
                  placeholder="مدير النظام"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminEmail">البريد الإلكتروني *</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={data.adminEmail}
                  onChange={(e) => updateData("adminEmail", e.target.value)}
                  placeholder="admin@example.com"
                  dir="ltr"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="adminPassword">كلمة المرور *</Label>
                  <Input
                    id="adminPassword"
                    type="password"
                    value={data.adminPassword}
                    onChange={(e) => updateData("adminPassword", e.target.value)}
                    placeholder="8 أحرف على الأقل"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminPasswordConfirm">تأكيد كلمة المرور *</Label>
                  <Input
                    id="adminPasswordConfirm"
                    type="password"
                    value={data.adminPasswordConfirm}
                    onChange={(e) => updateData("adminPasswordConfirm", e.target.value)}
                    placeholder="أعد كتابة كلمة المرور"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("platform")}>
                السابق
              </Button>
              <Button onClick={() => handleNext("admin", "email")}>التالي</Button>
            </div>
          </TabsContent>

          {/* Email Settings */}
          <TabsContent value="email" className="space-y-6">
            <div>
              <CardTitle className="text-xl mb-2">إعدادات البريد (اختياري)</CardTitle>
              <CardDescription>قم بإعداد SMTP لإرسال رسائل التحقق واستعادة كلمة المرور</CardDescription>
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">خادم SMTP</Label>
                  <Input
                    id="smtpHost"
                    value={data.smtpHost}
                    onChange={(e) => updateData("smtpHost", e.target.value)}
                    placeholder="smtp.gmail.com"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">المنفذ</Label>
                  <Input
                    id="smtpPort"
                    value={data.smtpPort}
                    onChange={(e) => updateData("smtpPort", e.target.value)}
                    placeholder="587"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="smtpUser">اسم المستخدم</Label>
                  <Input
                    id="smtpUser"
                    value={data.smtpUser}
                    onChange={(e) => updateData("smtpUser", e.target.value)}
                    placeholder="your-email@gmail.com"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPass">كلمة المرور</Label>
                  <Input
                    id="smtpPass"
                    type="password"
                    value={data.smtpPass}
                    onChange={(e) => updateData("smtpPass", e.target.value)}
                    placeholder="••••••••"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="smtpFrom">البريد المرسل منه</Label>
                <Input
                  id="smtpFrom"
                  value={data.smtpFrom}
                  onChange={(e) => updateData("smtpFrom", e.target.value)}
                  placeholder="noreply@yourdomain.com"
                  dir="ltr"
                />
              </div>

              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                يمكنك تخطي هذه الخطوة وإعدادها لاحقاً من لوحة التحكم
              </p>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("admin")}>
                السابق
              </Button>
              <Button onClick={() => handleNext("email", "finish")}>التالي</Button>
            </div>
          </TabsContent>

          {/* Finish Installation */}
          <TabsContent value="finish" className="space-y-6">
            <div>
              <CardTitle className="text-xl mb-2">تأكيد التثبيت</CardTitle>
              <CardDescription>راجع الإعدادات ثم اضغط تثبيت</CardDescription>
            </div>

            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">اسم المنصة:</span>
                  <span className="font-medium">
                    {data.platformLogo} {data.platformNameAr}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">بريد المدير:</span>
                  <span className="font-medium" dir="ltr">
                    {data.adminEmail}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">اسم المدير:</span>
                  <span className="font-medium">{data.adminName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إعدادات البريد:</span>
                  <span className="font-medium">{data.smtpHost ? "مُعدّ" : "غير مُعدّ"}</span>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                <h4 className="font-medium mb-2">ما سيتم إنشاؤه:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• إنشاء جداول قاعدة البيانات</li>
                  <li>• إضافة المواد الدراسية الافتراضية</li>
                  <li>• إنشاء حساب المدير الرئيسي</li>
                  <li>• إعداد نظام الإنجازات والنقاط</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("email")} disabled={isLoading}>
                السابق
              </Button>
              <Button onClick={handleInstall} disabled={isLoading} className="min-w-32">
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري التثبيت...
                  </>
                ) : (
                  "تثبيت المنصة"
                )}
              </Button>
            </div>
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  )
}
