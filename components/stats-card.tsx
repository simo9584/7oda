"use client"

import { useState } from "react"

interface StatsCardProps {
  icon: string
  label: string
  value: number
  suffix?: string
  delay?: number
}

export function StatsCard({ icon, label, value, suffix = "" }: StatsCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-300 md:p-6 ${
        isHovered ? "border-primary/50 shadow-2xl -translate-y-1 scale-[1.02]" : ""
      }`}
    >
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 transition-opacity duration-300" />
      )}

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground md:text-sm">{label}</p>
          <p
            className={`mt-2 text-2xl font-bold text-foreground md:text-3xl transition-transform duration-300 ${isHovered ? "scale-105" : ""}`}
          >
            {value.toLocaleString("ar-EG")}
            {suffix && <span className="text-lg text-muted-foreground md:text-xl">{suffix}</span>}
          </p>
        </div>
        <div
          className={`text-3xl opacity-80 md:text-4xl transition-transform duration-300 ${isHovered ? "scale-110" : ""}`}
        >
          {icon}
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary via-accent to-primary transition-all duration-300 ${
          isHovered ? "w-full" : "w-0"
        }`}
      />
    </div>
  )
}
