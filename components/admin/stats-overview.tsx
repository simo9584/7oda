"use client"

import { motion } from "framer-motion"
import type { Stats } from "@/lib/types"

interface StatsOverviewProps {
  stats: Stats
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const statItems = [
    { label: "إجمالي الملفات", value: stats.totalFiles, icon: "📄", color: "from-blue-500 to-cyan-500" },
    { label: "الملفات المعلقة", value: stats.pendingFiles, icon: "⏳", color: "from-yellow-500 to-orange-500" },
    { label: "التحميلات", value: stats.totalDownloads, icon: "⬇️", color: "from-green-500 to-emerald-500" },
    {
      label: "المساهمون",
      value: stats.totalContributors,
      icon: "👥",
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statItems.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative overflow-hidden rounded-xl bg-gradient-to-br from-card to-muted p-6 shadow-lg"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
          <div className="relative">
            <div className="mb-2 text-3xl">{stat.icon}</div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">{stat.value.toLocaleString("ar-EG")}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
