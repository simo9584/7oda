import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center">
        <div className="mb-6 text-8xl">🔍</div>
        <h1 className="mb-3 text-4xl font-bold text-foreground">المادة غير موجودة</h1>
        <p className="mb-6 text-lg text-muted-foreground">عذراً، لم نتمكن من العثور على المادة المطلوبة</p>
        <Link href="/">
          <Button size="lg" className="gap-2">
            <Home className="h-5 w-5" />
            العودة للرئيسية
          </Button>
        </Link>
      </div>
    </div>
  )
}
