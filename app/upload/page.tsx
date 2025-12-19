import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { UploadForm } from "@/components/upload-form"
import { isDatabaseInitialized, getSubjects } from "@/lib/db"
import { FileUp } from "lucide-react"

interface UploadPageProps {
  searchParams: Promise<{ subject?: string }>
}

export default async function UploadPage({ searchParams }: UploadPageProps) {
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

  const params = await searchParams
  const subjects = getSubjects()

  // Convert to expected format
  const formattedSubjects = subjects.map((s) => ({
    id: s.id,
    name: s.name,
    nameAr: s.name_ar,
    code: s.code,
    icon: s.icon,
    filesCount: s.files_count,
    createdAt: new Date(s.created_at),
  }))

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8 md:py-12 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <div className="mx-auto mb-4 inline-flex items-center justify-center rounded-2xl bg-primary p-4 md:p-5">
            <FileUp className="h-10 w-10 text-primary-foreground md:h-12 md:w-12" strokeWidth={1.5} />
          </div>
          <h1 className="font-heading mb-3 text-3xl font-normal text-foreground md:text-4xl lg:text-5xl">
            رفع ملف جديد
          </h1>
          <p className="text-base text-muted-foreground md:text-lg">
            ساهم في مساعدة زملائك من خلال مشاركة الامتحانات والتلخيصات
          </p>
        </div>

        <UploadForm subjects={formattedSubjects} preselectedSubjectId={params.subject} />

        <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-border bg-muted/30 p-5 md:mt-12 md:p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground md:text-xl">إرشادات الرفع</h2>
          <ul className="space-y-2 text-sm text-muted-foreground md:text-base">
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>تأكد من أن الملف بصيغة PDF فقط</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>حجم الملف يجب أن يكون أقل من 50 ميجابايت</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>تأكد من وضوح المحتوى وقابليته للقراءة</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>لا ترفع محتوى ينتهك حقوق الملكية الفكرية</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>سيتم مراجعة الملف من قبل الفريق خلال 3 أيام كحد أقصى</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
