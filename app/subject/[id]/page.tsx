import { notFound } from "next/navigation"
import { db } from "@/lib/database"
import { Navbar } from "@/components/navbar"
import { FileSection } from "@/components/file-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileUp } from "lucide-react"
import Link from "next/link"
import { AnimatedBackground } from "@/components/animated-background"
import { AdBanner } from "@/components/ad-banner"

interface SubjectPageProps {
  params: Promise<{ id: string }>
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { id } = await params
  const subject = await db.getSubjectById(id)

  if (!subject) {
    notFound()
  }

  const [examFiles, summaryFiles, courseFiles] = await Promise.all([
    db.getFiles({ subjectId: id, fileType: "exam", status: "approved" }),
    db.getFiles({ subjectId: id, fileType: "summary", status: "approved" }),
    db.getFiles({ subjectId: id, fileType: "course", status: "approved" }),
  ])

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Navbar />

      <section className="relative z-10 border-b border-border bg-gradient-to-b from-secondary to-background py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground md:mb-6"
          >
            <ArrowRight className="h-4 w-4" />
            العودة للرئيسية
          </Link>

          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <div className="rounded-2xl bg-primary p-3 text-4xl shadow-lg md:p-4 md:text-5xl lg:text-6xl">
                {subject.icon}
              </div>
              <div>
                <h1 className="font-heading mb-2 text-2xl font-normal text-foreground md:text-3xl lg:text-4xl">
                  {subject.nameAr}
                </h1>
                <p className="mb-1 text-base text-muted-foreground md:text-lg lg:text-xl">{subject.name}</p>
                <p className="font-mono text-xs text-muted-foreground md:text-sm">{subject.code}</p>
                {subject.description && (
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:mt-3 md:text-base">
                    {subject.description}
                  </p>
                )}
              </div>
            </div>

            <Link href={`/upload?subject=${subject.id}`} className="self-start sm:self-auto">
              <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <FileUp className="h-4 w-4 md:h-5 md:w-5" />
                <span className="text-sm md:text-base">ساهم برفع ملف</span>
              </Button>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:gap-4">
            <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-sm md:px-4">
              <p className="text-xs text-muted-foreground md:text-sm">إجمالي الملفات</p>
              <p className="text-xl font-bold text-foreground md:text-2xl">{subject.filesCount}</p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-sm md:px-4">
              <p className="text-xs text-muted-foreground md:text-sm">امتحانات</p>
              <p className="text-xl font-bold text-foreground md:text-2xl">{examFiles.length}</p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-sm md:px-4">
              <p className="text-xs text-muted-foreground md:text-sm">تلخيصات</p>
              <p className="text-xl font-bold text-foreground md:text-2xl">{summaryFiles.length}</p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-sm md:px-4">
              <p className="text-xs text-muted-foreground md:text-sm">أوراق</p>
              <p className="text-xl font-bold text-foreground md:text-2xl">{courseFiles.length}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container relative z-10 mx-auto px-4 pt-8 md:px-6 lg:px-8">
        <AdBanner position="inline" title="احتاج مساعدة؟" description="تواصل مع الدعم الفني" ctaText="تواصل معنا" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 md:px-6 md:py-12 lg:px-8">
        <FileSection
          title="الامتحانات السابقة"
          icon="📝"
          files={examFiles}
          emptyMessage="لا توجد امتحانات سابقة حتى الآن. كن أول من يساهم!"
        />

        <FileSection
          title="تلخيصات الطلاب"
          icon="📖"
          files={summaryFiles}
          emptyMessage="لا توجد تلخيصات حتى الآن. شارك ملخصاتك لمساعدة زملائك!"
        />

        <FileSection
          title="أوراق الكورسات"
          icon="📋"
          files={courseFiles}
          emptyMessage="لا توجد أوراق كورسات حتى الآن. ارفع مذكراتك للمشاركة!"
        />
      </div>
    </div>
  )
}
