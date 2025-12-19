"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Sparkles, X } from "lucide-react"

export function StreakBadge() {
  const [show, setShow] = useState(false)
  const [visitCount, setVisitCount] = useState(0)
  const [tipOfDay, setTipOfDay] = useState("")

  const tips = [
    "نصيحة اليوم: استخدم البحث المتقدم للوصول السريع للملفات",
    "نصيحة اليوم: قيّم الملفات لمساعدة زملائك",
    "نصيحة اليوم: شارك ملفاتك لتحصل على نقاط المساهمة",
    "نصيحة اليوم: تابع قسم الأكثر تحميلاً للملفات المهمة",
  ]

  useEffect(() => {
    // Get visit count from localStorage
    const visits = localStorage.getItem("akademia_visits")
    const lastVisit = localStorage.getItem("akademia_last_visit")
    const today = new Date().toDateString()

    if (lastVisit !== today) {
      const newCount = visits ? Number.parseInt(visits) + 1 : 1
      setVisitCount(newCount)
      localStorage.setItem("akademia_visits", newCount.toString())
      localStorage.setItem("akademia_last_visit", today)

      // Random tip
      setTipOfDay(tips[Math.floor(Math.random() * tips.length)])

      // Show badge after 2 seconds
      setTimeout(() => setShow(true), 2000)
    }
  }, [])

  if (!show) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="fixed bottom-6 left-6 z-50 max-w-sm"
      >
        <div className="relative rounded-xl border border-primary/20 bg-card/95 backdrop-blur-lg p-4 shadow-2xl">
          <button
            onClick={() => setShow(false)}
            className="absolute top-2 left-2 p-1 rounded-full hover:bg-muted transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-start gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
            >
              <Trophy className="h-8 w-8 text-yellow-500" />
            </motion.div>
            <div className="flex-1">
              {visitCount > 1 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-bold text-primary mb-1"
                >
                  🎉 هذه زيارتك رقم {visitCount} هذا الأسبوع!
                </motion.p>
              )}
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                {tipOfDay}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
