"use client"

import { motion } from "framer-motion"
import type { File } from "@/lib/types"
import { FileCard } from "./file-card"

interface FileSectionProps {
  title: string
  icon: string
  files: File[]
  emptyMessage: string
}

export function FileSection({ title, icon, files, emptyMessage }: FileSectionProps) {
  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center gap-3"
      >
        <div className="rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 p-3 text-3xl">{icon}</div>
        <h2 className="text-3xl font-bold text-foreground">{title}</h2>
        <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
          {files.length} ملف
        </span>
      </motion.div>

      {files.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-12 text-center"
        >
          <p className="text-lg text-muted-foreground">{emptyMessage}</p>
        </motion.div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {files.map((file, index) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: "easeOut",
              }}
            >
              <FileCard file={file} index={index} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
