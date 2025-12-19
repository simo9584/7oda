import { redirect } from "next/navigation"
import { isDatabaseInitialized } from "@/lib/db"
import { InstallForm } from "@/components/install-form"

export default function InstallPage() {
  // Check if already installed
  let isInstalled = false
  try {
    isInstalled = isDatabaseInitialized()
  } catch {
    isInstalled = false
  }

  if (isInstalled) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary text-4xl text-primary-foreground mb-4">
            🎓
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-normal text-foreground mb-2">تثبيت منصة الزيتونة</h1>
          <p className="text-muted-foreground text-lg">مرحباً بك! قم بإعداد منصتك الأكاديمية في خطوات بسيطة</p>
        </div>

        <InstallForm />
      </div>
    </div>
  )
}
