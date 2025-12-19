"use client"

import { motion } from "framer-motion"

export function SkeletonCard() {
  return (
    <motion.div
      className="rounded-xl border border-border bg-card p-6 space-y-4"
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-lg bg-muted animate-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
          <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded animate-pulse w-full" />
        <div className="h-3 bg-muted rounded animate-pulse w-5/6" />
      </div>
      <div className="flex justify-between items-center">
        <div className="h-8 bg-muted rounded animate-pulse w-20" />
        <div className="h-8 bg-muted rounded animate-pulse w-24" />
      </div>
    </motion.div>
  )
}
