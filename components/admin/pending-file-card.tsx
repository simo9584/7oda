"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, X, Eye, FileText, Calendar, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { File } from "@/lib/types"
import { reviewFile } from "@/lib/actions/admin-actions"
import { toast } from "@/hooks/use-toast"

interface PendingFileCardProps {
  file: File
  onReviewed: () => void
}

const fileTypeLabels = {
  exam: "امتحان سابق",
  summary: "تلخيص",
  course: "ورق كورس",
}

export function PendingFileCard({ file, onReviewed }: PendingFileCardProps) {
  const [isReviewing, setIsReviewing] = useState(false)
  const [showRejectForm, setShowRejectForm] = useState(false)
  const [adminNote, setAdminNote] = useState("")

  const handleReview = async (status: "approved" | "rejected") => {
    if (status === "rejected" && !adminNote.trim()) {
      toast({
        title: "يرجى إضافة سبب الرفض",
        description: "يجب إضافة ملاحظة توضح سبب رفض الملف",
        variant: "destructive",
      })
      return
    }

    setIsReviewing(true)

    const result = await reviewFile(file.id, status, adminNote || undefined, "Admin User")

    if (result.success) {
      toast({
        title: status === "approved" ? "تم قبول الملف" : "تم رفض الملف",
        description: `الملف: ${file.title}`,
      })
      onReviewed()
    } else {
      toast({
        title: "خطأ",
        description: result.error || "حدث خطأ أثناء المراجعة",
        variant: "destructive",
      })
    }

    setIsReviewing(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="overflow-hidden rounded-xl border border-border bg-card shadow-md"
    >
      <div className="border-b border-border bg-muted/30 p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">{file.title}</h3>
            </div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {fileTypeLabels[file.fileType]}
            </span>
          </div>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200">
            قيد المراجعة
          </span>
        </div>
      </div>

      <div className="p-4">
        {file.description && (
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">{file.description}</p>
          </div>
        )}

        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{file.uploaderEmail}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{new Date(file.createdAt).toLocaleDateString("ar-EG")}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>{(file.fileSize / 1024 / 1024).toFixed(2)} MB</span>
          </div>
        </div>

        {showRejectForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-4">
            <Textarea
              placeholder="اكتب سبب الرفض..."
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              className="mb-2"
              rows={3}
            />
          </motion.div>
        )}

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
            <Eye className="h-4 w-4" />
            معاينة
          </Button>

          {!showRejectForm ? (
            <>
              <Button
                onClick={() => handleReview("approved")}
                disabled={isReviewing}
                size="sm"
                className="flex-1 gap-2 bg-green-600 text-white hover:bg-green-700"
              >
                <Check className="h-4 w-4" />
                قبول
              </Button>

              <Button
                onClick={() => setShowRejectForm(true)}
                disabled={isReviewing}
                size="sm"
                variant="destructive"
                className="flex-1 gap-2"
              >
                <X className="h-4 w-4" />
                رفض
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={() => handleReview("rejected")}
                disabled={isReviewing || !adminNote.trim()}
                size="sm"
                variant="destructive"
                className="flex-1"
              >
                تأكيد الرفض
              </Button>

              <Button onClick={() => setShowRejectForm(false)} disabled={isReviewing} size="sm" variant="outline">
                إلغاء
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
