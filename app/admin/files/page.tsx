"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { getAllFiles } from "@/lib/actions/admin-actions"
import type { File } from "@/lib/types"
import { Loader2, FileText, Download, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AllFilesPage() {
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFiles = async () => {
      const result = await getAllFiles()
      if (result.success && result.data) {
        setFiles(result.data)
      }
      setLoading(false)
    }
    loadFiles()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const approvedFiles = files.filter((f) => f.status === "approved")
  const rejectedFiles = files.filter((f) => f.status === "rejected")

  return (
    <div className="container mx-auto p-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-foreground">جميع الملفات</h1>
        <p className="text-muted-foreground">
          {approvedFiles.length} مقبول، {rejectedFiles.length} مرفوض
        </p>
      </div>

      <div className="space-y-4">
        {files.map((file, index) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <FileText className="mt-1 h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground">{file.title}</h3>
                <p className="text-sm text-muted-foreground">{file.uploaderEmail}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {file.downloadsCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {file.ratingsAverage.toFixed(1)}
                  </span>
                  <span>{new Date(file.createdAt).toLocaleDateString("ar-EG")}</span>
                </div>
              </div>
            </div>

            <Badge
              variant={
                file.status === "approved" ? "default" : file.status === "rejected" ? "destructive" : "secondary"
              }
            >
              {file.status === "approved" ? "مقبول" : file.status === "rejected" ? "مرفوض" : "معلق"}
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
