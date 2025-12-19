"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Download, Share2, Star, MessageSquare, Bookmark, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ReviewsList } from "@/components/reviews-list"
import { AddReviewDialog } from "@/components/add-review-dialog"
import { SocialShareButtons } from "@/components/social-share-buttons"
import { PdfPreviewDialog } from "@/components/pdf-preview-dialog"
import { toast } from "@/hooks/use-toast"
import type { File } from "@/lib/types"

const fileTypeLabels = {
  exam: "امتحان سابق",
  summary: "تلخيص",
  course: "ورق كورس",
}

const fileTypeIcons = {
  exam: "📝",
  summary: "📖",
  course: "📋",
}

export default function FilePage() {
  const params = useParams()
  const router = useRouter()
  const fileId = params.id as string

  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    fetchFileDetails()
  }, [fileId])

  const fetchFileDetails = async () => {
    try {
      const response = await fetch(`/api/files/${fileId}`)
      if (!response.ok) throw new Error("File not found")

      const data = await response.json()
      setFile(data.file)
    } catch (error) {
      toast({
        title: "خطأ",
        description: "تعذر تحميل تفاصيل الملف",
        variant: "destructive",
      })
      router.push("/browse")
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!file) return

    try {
      await fetch(`/api/files/${fileId}/download`, { method: "POST" })
      window.open(file.fileUrl, "_blank")
      toast({
        title: "جاري التحميل",
        description: "تم بدء تحميل الملف",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل تحميل الملف",
        variant: "destructive",
      })
    }
  }

  const handleBookmark = async () => {
    try {
      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileId }),
      })

      if (!response.ok) throw new Error()

      toast({
        title: "تم الحفظ",
        description: "تمت إضافة الملف إلى المفضلة",
      })
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل حفظ الملف",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20">
          <div className="flex items-center justify-center">
            <div className="text-lg">جاري التحميل...</div>
          </div>
        </div>
      </div>
    )
  }

  if (!file) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <button onClick={() => router.push("/")} className="hover:text-foreground">
              الرئيسية
            </button>
            <span>/</span>
            <button onClick={() => router.push("/browse")} className="hover:text-foreground">
              تصفح الملفات
            </button>
            <span>/</span>
            <span className="text-foreground">{file.title}</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* File Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="text-5xl">{fileTypeIcons[file.fileType]}</div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{file.title}</CardTitle>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="secondary">{fileTypeLabels[file.fileType]}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{file.ratingsAverage.toFixed(1)}</span>
                            <span className="text-sm text-muted-foreground">({file.ratingsCount} تقييم)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {file.description && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="font-semibold mb-2">الوصف</h3>
                        <p className="text-muted-foreground leading-relaxed">{file.description}</p>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">{file.downloadsCount}</div>
                      <div className="text-sm text-muted-foreground">تحميل</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">{file.ratingsCount}</div>
                      <div className="text-sm text-muted-foreground">تقييم</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">
                        {(file.fileSize / 1024 / 1024).toFixed(1)} MB
                      </div>
                      <div className="text-sm text-muted-foreground">الحجم</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button onClick={handleDownload} size="lg" className="w-full gap-2">
                      <Download className="h-5 w-5" />
                      تحميل الملف
                    </Button>
                    <Button onClick={() => setShowPreview(true)} variant="outline" size="lg" className="w-full gap-2">
                      <Eye className="h-5 w-5" />
                      معاينة
                    </Button>
                    <Button
                      onClick={handleBookmark}
                      variant="outline"
                      size="lg"
                      className="w-full gap-2 bg-transparent"
                    >
                      <Bookmark className="h-5 w-5" />
                      حفظ في المفضلة
                    </Button>
                    <Button
                      onClick={() => setShowReviewDialog(true)}
                      variant="outline"
                      size="lg"
                      className="w-full gap-2"
                    >
                      <Star className="h-5 w-5" />
                      إضافة مراجعة
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Reviews Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    المراجعات والتقييمات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ReviewsList fileId={fileId} />
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Share Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Share2 className="h-5 w-5" />
                    مشاركة الملف
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SocialShareButtons
                    url={typeof window !== "undefined" ? window.location.href : ""}
                    title={file.title}
                    description={file.description || ""}
                  />
                </CardContent>
              </Card>

              {/* File Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">معلومات الملف</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">تاريخ الرفع</span>
                    <span className="font-medium">{new Date(file.createdAt).toLocaleDateString("ar-EG")}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">رافع الملف</span>
                    <span className="font-medium">{file.uploaderEmail}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">نوع الملف</span>
                    <span className="font-medium">{fileTypeLabels[file.fileType]}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">الحالة</span>
                    <Badge variant={file.status === "approved" ? "default" : "secondary"}>
                      {file.status === "approved" ? "معتمد" : "قيد المراجعة"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />

      <AddReviewDialog
        open={showReviewDialog}
        onOpenChange={setShowReviewDialog}
        fileId={fileId}
        onReviewAdded={fetchFileDetails}
      />

      <PdfPreviewDialog open={showPreview} onOpenChange={setShowPreview} fileUrl={file.fileUrl} fileName={file.title} />
    </div>
  )
}
