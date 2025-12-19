"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, Upload } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function FloatingUploadButton() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const handleUploadClick = () => {
    router.push("/upload")
  }

  return (
    <>
      <motion.button
        className="fixed bottom-6 left-6 z-50 rounded-full bg-gradient-to-r from-primary to-accent p-4 text-white shadow-2xl md:bottom-8 md:left-8"
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        animate={{
          boxShadow: [
            "0 0 20px rgba(99, 102, 241, 0.3)",
            "0 0 40px rgba(99, 102, 241, 0.5)",
            "0 0 20px rgba(99, 102, 241, 0.3)",
          ],
        }}
        transition={{
          boxShadow: { duration: 2, repeat: Number.POSITIVE_INFINITY },
        }}
      >
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
          <Plus className="h-6 w-6" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed bottom-24 left-6 z-50 w-72 rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-6 shadow-2xl md:bottom-28 md:left-8"
              initial={{ scale: 0, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: 50 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 left-3 rounded-full p-1 hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">رفع ملف جديد</h3>
                  <p className="text-xs text-muted-foreground">شارك معرفتك مع زملائك</p>
                </div>
              </div>

              <motion.button
                onClick={handleUploadClick}
                className="w-full rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-3 text-sm font-medium text-white shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                ابدأ الرفع الآن
              </motion.button>

              <p className="mt-3 text-center text-xs text-muted-foreground">سيتم مراجعة الملف خلال 3 أيام</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
