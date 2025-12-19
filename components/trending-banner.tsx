"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Flame } from "lucide-react"

interface TrendingFile {
  title: string
  subject: string
  downloads: number
}

export function TrendingBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Mock trending files - in production, fetch from API
  const trendingFiles: TrendingFile[] = [
    { title: "ملخص مادة المحاسبة المالية", subject: "محاسبة مالية", downloads: 324 },
    { title: "امتحان الميدترم 2024", subject: "إدارة أعمال", downloads: 298 },
    { title: "تلخيص شامل للقانون المدني", subject: "قانون مدني", downloads: 276 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trendingFiles.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full bg-gradient-to-r from-orange-500/10 via-red-500/10 to-pink-500/10 border-b border-orange-500/20 overflow-hidden">
      <div className="container mx-auto px-4 py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex items-center justify-center gap-3 text-sm"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              <Flame className="h-5 w-5 text-orange-500" />
            </motion.div>
            <span className="font-medium text-orange-600 dark:text-orange-400">🔥 الأكثر تحميلاً الآن:</span>
            <span className="text-foreground font-bold">{trendingFiles[currentIndex].title}</span>
            <span className="text-muted-foreground text-xs">({trendingFiles[currentIndex].downloads} تحميل)</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
