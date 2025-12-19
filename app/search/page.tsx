"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { FileCard } from "@/components/file-card"
import { searchFiles } from "@/lib/actions/file-actions"
import type { File } from "@/lib/types"
import { Search, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState<File[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const performSearch = async () => {
      if (!query) {
        setResults([])
        setLoading(false)
        return
      }

      setLoading(true)
      const result = await searchFiles(query)

      if (result.success && result.data) {
        setResults(result.data)
      }
      setLoading(false)
    }

    performSearch()
  }, [query])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <Search className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">نتائج البحث</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            البحث عن: <span className="font-semibold text-foreground">"{query}"</span>
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : results.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-12 text-center"
          >
            <div className="mb-4 text-6xl">🔍</div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">لا توجد نتائج</h2>
            <p className="text-muted-foreground">جرب البحث بكلمات مختلفة</p>
          </motion.div>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground">وجدنا {results.length} نتيجة</p>
            <div className="grid gap-4 md:grid-cols-2">
              {results.map((file, index) => (
                <FileCard key={file.id} file={file} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
