"use client"

import { motion } from "framer-motion"
import { X } from "lucide-react"
import { useState } from "react"

interface AdBannerProps {
  position?: "top" | "sidebar" | "inline"
  title?: string
  description?: string
  ctaText?: string
  ctaLink?: string
}

export function AdBanner({
  position = "inline",
  title = "أعلن هنا",
  description = "احجز مساحتك الإعلانية الآن",
  ctaText = "تواصل معنا",
  ctaLink = "/contact",
}: AdBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const positionStyles = {
    top: "w-full",
    sidebar: "w-full max-w-xs",
    inline: "w-full max-w-4xl mx-auto",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: position === "top" ? -20 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden rounded-xl border border-dashed border-border bg-gradient-to-r from-secondary/50 to-accent/20 p-6 ${positionStyles[position]}`}
    >
      <button
        onClick={() => setIsVisible(false)}
        className="absolute left-2 top-2 rounded-full p-1 hover:bg-background/80 transition-colors"
      >
        <X className="h-4 w-4 text-muted-foreground" />
      </button>

      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <h3 className="font-heading text-xl md:text-2xl font-normal text-foreground mb-2">{title}</h3>
        </motion.div>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <motion.a
          href={ctaLink}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          {ctaText}
        </motion.a>
      </div>

      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
      <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-accent/5 blur-2xl" />
    </motion.div>
  )
}
