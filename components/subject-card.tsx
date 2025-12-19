"use client"
import Link from "next/link"
import type { Subject } from "@/lib/types"

interface SubjectCardProps {
  subject: Subject
  index: number
}

export function SubjectCard({ subject, index }: SubjectCardProps) {
  return (
    <Link
      href={`/subject/${subject.id}`}
      className="group relative block overflow-hidden rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-lg md:p-6"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="text-4xl transition-transform duration-300 group-hover:scale-110 md:text-5xl">
            {subject.icon}
          </div>
          {subject.filesCount > 0 && (
            <span className="whitespace-nowrap rounded-full bg-accent/20 px-2.5 py-1 text-xs font-medium text-accent-foreground transition-transform duration-300 group-hover:scale-105 md:px-3 md:text-sm">
              {subject.filesCount} ملف
            </span>
          )}
        </div>

        <h3 className="mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary md:text-xl">
          {subject.nameAr}
        </h3>
        <p className="mb-1 text-sm text-muted-foreground">{subject.name}</p>
        <p className="font-mono text-xs text-muted-foreground">{subject.code}</p>

        {subject.description && (
          <p className="mt-3 line-clamp-2 text-xs text-muted-foreground md:text-sm">{subject.description}</p>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary via-accent to-primary transition-all duration-300 group-hover:w-full" />
    </Link>
  )
}
