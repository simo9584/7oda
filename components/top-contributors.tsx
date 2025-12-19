"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Medal } from "lucide-react"

interface Contributor {
  email: string
  filesCount: number
  rank: number
}

interface TopContributorsProps {
  contributors: Contributor[]
}

export function TopContributors({ contributors }: TopContributorsProps) {
  if (contributors.length === 0) return null

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Award className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-orange-600" />
      default:
        return (
          <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            {rank}
          </div>
        )
    }
  }

  return (
    <section className="container mx-auto px-4 py-12 md:px-6 md:py-16 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 md:mb-12"
      >
        <h2 className="font-heading mb-3 text-3xl font-normal text-foreground md:text-4xl">الأكثر مساهمة</h2>
        <p className="text-base text-muted-foreground md:text-lg">الطلاب الذين أثروا المنصة بمشاركاتهم القيّمة</p>
      </motion.div>

      <div className="mx-auto max-w-4xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributors.slice(0, 6).map((contributor, index) => (
            <motion.div
              key={contributor.email}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="absolute top-0 right-0 h-20 w-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />

              <div className="relative flex items-center gap-4">
                <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                  {getRankIcon(contributor.rank)}
                </motion.div>

                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{contributor.email.split("@")[0]}</p>
                  <p className="text-xs text-muted-foreground">{contributor.filesCount} ملف مساهم</p>
                </div>
              </div>

              {contributor.rank <= 3 && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
