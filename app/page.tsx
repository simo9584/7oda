import { redirect } from "next/navigation"
import { isDatabaseInitialized, getStats, getSubjects } from "@/lib/db"
import { HeroSection } from "@/components/hero-section"
import { StatsCard } from "@/components/stats-card"
import { SubjectCard } from "@/components/subject-card"
import { Navbar } from "@/components/navbar"
import { AnimatedBackground } from "@/components/animated-background"
import { AdBanner } from "@/components/ad-banner"
import { TopContributors } from "@/components/top-contributors"
import { FloatingUploadButton } from "@/components/floating-upload-button"
import { LiveCounter } from "@/components/live-counter"
import { Footer } from "@/components/footer"

export default async function HomePage() {
  // Check if installed
  let isInstalled = false
  try {
    isInstalled = isDatabaseInitialized()
  } catch {
    isInstalled = false
  }

  if (!isInstalled) {
    redirect("/install")
  }

  // Fetch data from database
  let stats = { totalFiles: 0, totalDownloads: 0, totalContributors: 0, pendingFiles: 0, filesThisWeek: 0 }
  let subjects: { id: string; name: string; name_ar: string; code: string; icon: string; files_count: number }[] = []
  const topContributors: { email: string; name: string; filesCount: number; rank: number }[] = []

  try {
    stats = getStats()
    subjects = getSubjects()
  } catch (error) {
    console.error("Error loading data:", error)
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <FloatingUploadButton />

      <HeroSection />

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8 relative z-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          <StatsCard icon="📄" label="إجمالي الملفات" value={stats.totalFiles} />
          <StatsCard icon="⬇️" label="التحميلات" value={stats.totalDownloads} />
          <StatsCard icon="👥" label="المساهمون" value={stats.totalContributors} />
          <StatsCard icon="🔥" label="ملفات هذا الأسبوع" value={stats.filesThisWeek} suffix="+" />
        </div>

        <div className="mt-12 py-8 rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm">
          <LiveCounter initialCount={stats.totalDownloads} label="إجمالي التحميلات اليوم (مباشر)" />
        </div>
      </section>

      <div className="container mx-auto px-4 pb-8 md:px-6 lg:px-8 relative z-10">
        <AdBanner position="inline" />
      </div>

      {topContributors.length > 0 && (
        <div className="relative z-10">
          <TopContributors contributors={topContributors} />
        </div>
      )}

      {/* Subjects Section */}
      <section className="container mx-auto px-4 pb-16 md:px-6 md:pb-20 lg:px-8 relative z-10">
        <div className="mb-8 text-center md:mb-12">
          <h2 className="font-heading mb-3 text-3xl font-normal text-foreground md:text-4xl">المواد الدراسية</h2>
          <p className="text-base text-muted-foreground md:text-lg">اختر المادة لتصفح الملفات المتاحة</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6">
          {subjects.map((subject, index) => (
            <SubjectCard
              key={subject.id}
              subject={{
                id: subject.id,
                name: subject.name,
                nameAr: subject.name_ar,
                code: subject.code,
                icon: subject.icon,
                filesCount: subject.files_count,
                createdAt: new Date(),
              }}
              index={index}
            />
          ))}
        </div>
      </section>

      <div className="container mx-auto px-4 pb-12 md:px-6 lg:px-8 relative z-10">
        <AdBanner
          position="inline"
          title="انضم لمجتمع المنصة"
          description="شارك ملفاتك وساعد زملائك"
          ctaText="ارفع ملف الآن"
          ctaLink="/upload"
        />
      </div>

      <Footer />
    </div>
  )
}
