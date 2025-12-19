"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { FileText, Clock, CheckCircle, XCircle, Download, Star, Calendar } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import type { File } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"
import { ar } from "date-fns/locale"

export default function MyFilesPage() {
  const [email, setEmail] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoading(true)
    setHasSearched(true)

    // Simulate API call - in production this would call a server action
    setTimeout(() => {
      // Mock data - in production this would fetch from database
      const mockFiles: File[] = []
      setFiles(mockFiles)
      setIsLoading(false)
    }, 800)
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return {
          icon: Clock,
          label: "قيد المراجعة",
          color: "text-yellow-600 dark:text-yellow-400",
          bgColor: "bg-yellow-500/10",
        }
      case "approved":
        return {
          icon: CheckCircle,
          label: "مقبول",
          color: "text-green-600 dark:text-green-400",
          bgColor: "bg-green-500/10",
        }
      case "rejected":
        return {
          icon: XCircle,
          label: "مرفوض",
          color: "text-red-600 dark:text-red-400",
          bgColor: "bg-red-500/10",
        }
      default:
        return {
          icon: Clock,
          label: "غير محدد",
          color: "text-muted-foreground",
          bgColor: "bg-muted",
        }
    }
  }

  const getFileTypeLabel = (type: string) => {
    switch (type) {
      case "exam":
        return "امتحان"
      case "summary":
        return "تلخيص"
      case "course":
        return "مذكرة"
      default:
        return type
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          <div className="mb-8 text-center md:mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="mb-4 inline-flex items-center justify-center rounded-2xl bg-primary p-4 md:p-5"
            >
              <FileText className="h-8 w-8 text-primary-foreground md:h-10 md:w-10" strokeWidth={1.5} />
            </motion.div>
            <h1 className="font-heading mb-3 text-3xl font-normal text-foreground md:text-4xl lg:text-5xl">ملفاتي</h1>
            <p className="text-base text-muted-foreground md:text-lg">تتبع حالة الملفات التي قمت برفعها على المنصة</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8 rounded-xl border border-border bg-card p-6 shadow-lg md:p-8"
          >
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                  أدخل بريدك الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 md:text-base"
                  placeholder="البريد الإلكتروني الذي استخدمته عند رفع الملفات"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full gap-2 bg-primary text-base text-primary-foreground hover:bg-primary/90"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    جاري البحث...
                  </>
                ) : (
                  <>
                    <FileText className="h-5 w-5" />
                    عرض ملفاتي
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {hasSearched && !isLoading && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              {files.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
                  <FileText className="mx-auto mb-4 h-16 w-16 text-muted-foreground opacity-50" />
                  <h3 className="mb-2 text-lg font-semibold text-foreground">لم يتم العثور على ملفات</h3>
                  <p className="text-sm text-muted-foreground">
                    لا توجد ملفات مرتبطة بهذا البريد الإلكتروني
                    <br />
                    تأكد من إدخال البريد الصحيح الذي استخدمته عند الرفع
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground md:text-2xl">ملفاتك ({files.length})</h2>

                  <div className="grid gap-4 md:gap-6">
                    {files.map((file, index) => {
                      const statusInfo = getStatusInfo(file.status)
                      const StatusIcon = statusInfo.icon

                      return (
                        <motion.div
                          key={file.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md"
                        >
                          <div className="p-5 md:p-6">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex-1 space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-lg font-semibold text-foreground">{file.title}</h3>
                                  <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusInfo.bgColor} ${statusInfo.color}`}
                                  >
                                    <StatusIcon className="mb-0.5 inline h-3 w-3" /> {statusInfo.label}
                                  </span>
                                  <span className="rounded-full bg-accent/20 px-2.5 py-1 text-xs font-medium text-accent-foreground">
                                    {getFileTypeLabel(file.fileType)}
                                  </span>
                                </div>

                                {file.description && (
                                  <p className="text-sm text-muted-foreground">{file.description}</p>
                                )}

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {formatDistanceToNow(file.createdAt, {
                                      addSuffix: true,
                                      locale: ar,
                                    })}
                                  </span>
                                  {file.status === "approved" && (
                                    <>
                                      <span className="flex items-center gap-1">
                                        <Download className="h-3 w-3" />
                                        {file.downloadsCount} تحميل
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                        {file.ratingsAverage.toFixed(1)} ({file.ratingsCount})
                                      </span>
                                    </>
                                  )}
                                </div>

                                {file.status === "rejected" && file.adminNote && (
                                  <div className="rounded-lg bg-destructive/10 p-3">
                                    <p className="text-xs font-medium text-destructive">سبب الرفض:</p>
                                    <p className="mt-1 text-sm text-destructive">{file.adminNote}</p>
                                  </div>
                                )}

                                {file.status === "approved" && file.reviewedAt && (
                                  <div className="text-xs text-muted-foreground">
                                    تمت الموافقة{" "}
                                    {formatDistanceToNow(file.reviewedAt, {
                                      addSuffix: true,
                                      locale: ar,
                                    })}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
