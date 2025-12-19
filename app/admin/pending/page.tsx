"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { PendingFileCard } from "@/components/admin/pending-file-card"
import { getPendingFiles } from "@/lib/actions/admin-actions"
import type { File } from "@/lib/types"
import { Loader2 } from "lucide-react"

export default function PendingFilesPage() {
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(true)

  const loadFiles = async () => {
    setLoading(true)
    const result = await getPendingFiles()
    if (result.success && result.data) {
      setFiles(result.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadFiles()
  }, [])

  const handleReviewed = () => {
    loadFiles()
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto p-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-foreground">الملفات المعلقة</h1>
        <p className="text-muted-foreground">راجع الملفات المرفوعة وقرر قبولها أو رفضها</p>
      </div>

      {files.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-12 text-center"
        >
          <div className="mb-4 text-6xl">✅</div>
          <h2 className="mb-2 text-2xl font-bold text-foreground">لا توجد ملفات معلقة</h2>
          <p className="text-muted-foreground">جميع الملفات تمت مراجعتها</p>
        </motion.div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {files.map((file) => (
            <PendingFileCard key={file.id} file={file} onReviewed={handleReviewed} />
          ))}
        </div>
      )}
    </div>
  )
}
