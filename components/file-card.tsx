"use client"

import { motion } from "framer-motion"
import { Download, Star, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { File } from "@/lib/types"
import { useState } from "react"
import { rateFile, incrementDownload } from "@/lib/actions/file-actions"
import { toast } from "@/hooks/use-toast"
import { PdfPreviewDialog } from "./pdf-preview-dialog"

interface FileCardProps {
  file: File
  index: number
}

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

export function FileCard({ file, index }: FileCardProps) {
  const [userRating, setUserRating] = useState<number | null>(null)
  const [isRating, setIsRating] = useState(false)
  const [localRating, setLocalRating] = useState(file.ratingsAverage)
  const [localRatingsCount, setLocalRatingsCount] = useState(file.ratingsCount)
  const [showPreview, setShowPreview] = useState(false)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)

  const handleRate = async (rating: number) => {
    if (isRating || userRating !== null) return

    setIsRating(true)
    const result = await rateFile(file.id, rating)

    if (result.success) {
      setUserRating(rating)
      // Optimistic update
      const newAverage = (localRating * localRatingsCount + rating) / (localRatingsCount + 1)
      setLocalRating(newAverage)
      setLocalRatingsCount(localRatingsCount + 1)
      toast({
        title: "شكراً على تقييمك",
        description: "تم حفظ تقييمك بنجاح",
      })
    } else {
      toast({
        title: "خطأ",
        description: result.error || "حدث خطأ أثناء التقييم",
        variant: "destructive",
      })
    }
    setIsRating(false)
  }

  const handleDownload = async () => {
    await incrementDownload(file.id)
    // In production, this would trigger actual file download
    window.open(file.fileUrl, "_blank")
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        whileHover={{ scale: 1.02, y: -8 }}
        className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-2xl"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="text-4xl"
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {fileTypeIcons[file.fileType]}
              </motion.div>
              <div>
                <h3 className="mb-1 text-lg font-bold text-foreground">{file.title}</h3>
                <motion.span
                  className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  whileHover={{ scale: 1.05 }}
                >
                  {fileTypeLabels[file.fileType]}
                </motion.span>
              </div>
            </div>
          </div>

          {file.description && <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{file.description}</p>}

          <div className="mb-4 flex items-center gap-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  type="button"
                  key={star}
                  onClick={() => handleRate(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                  disabled={isRating || userRating !== null}
                  whileHover={{ scale: 1.3, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-all disabled:cursor-not-allowed"
                >
                  <Star
                    className={`h-5 w-5 transition-all ${
                      hoveredStar !== null
                        ? star <= hoveredStar
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                        : userRating !== null
                          ? star <= userRating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                          : star <= Math.round(localRating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                    }`}
                  />
                </motion.button>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {localRating.toFixed(1)} ({localRatingsCount})
            </span>
          </div>

          {/* Stats and Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <motion.span className="flex items-center gap-1" whileHover={{ scale: 1.1 }}>
                <Download className="h-4 w-4" />
                {file.downloadsCount}
              </motion.span>
              <span className="text-xs">{(file.fileSize / 1024 / 1024).toFixed(1)} MB</span>
            </div>

            <div className="flex gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => setShowPreview(true)}
                >
                  <Eye className="h-4 w-4" />
                  معاينة
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="sm"
                  onClick={handleDownload}
                  className="gap-2 bg-gradient-to-r from-primary to-accent text-white hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  تحميل
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.4 }}
        />

        <motion.div
          className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="pointer-events-none absolute -left-4 -bottom-4 h-24 w-24 rounded-full bg-accent/10 blur-2xl opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      <PdfPreviewDialog open={showPreview} onOpenChange={setShowPreview} fileUrl={file.fileUrl} fileName={file.title} />
    </>
  )
}
