"use client"

import { useEffect, useState } from "react"
import { Star, Award } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function UserPointsBadge() {
  const [points, setPoints] = useState(0)
  const [rank, setRank] = useState(0)

  useEffect(() => {
    loadPoints()
  }, [])

  const loadPoints = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")
      if (!userEmail) return

      const response = await fetch(`/api/points?userId=${userEmail}`)
      if (response.ok) {
        const data = await response.json()
        setPoints(data.points)
        setRank(data.rank)
      }
    } catch (error) {
      console.error("Failed to load points:", error)
    }
  }

  const userEmail = localStorage.getItem("userEmail")
  if (!userEmail) return null

  return (
    <Link href="/leaderboard">
      <Badge variant="secondary" className="flex items-center gap-2 cursor-pointer hover:bg-secondary/80 px-3 py-1.5">
        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
        <span className="font-semibold">{points}</span>
        {rank > 0 && rank <= 10 && (
          <>
            <Award className="h-4 w-4 text-primary" />
            <span className="text-xs">#{rank}</span>
          </>
        )}
      </Badge>
    </Link>
  )
}
