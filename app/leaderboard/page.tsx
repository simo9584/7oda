"use client"

import { useEffect, useState } from "react"
import { Trophy, Medal, Award, TrendingUp, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface UserPoints {
  userId: string
  userEmail: string
  userName?: string
  totalPoints: number
  achievementsCount: number
  uploadsCount: number
  helpfulVotes: number
  rank: number
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<UserPoints[]>([])
  const [loading, setLoading] = useState(true)
  const [userRank, setUserRank] = useState<UserPoints | null>(null)

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    try {
      const response = await fetch("/api/leaderboard")
      if (response.ok) {
        const data = await response.json()
        setLeaderboard(data.leaderboard)

        // Find current user rank
        const userEmail = localStorage.getItem("userEmail")
        if (userEmail) {
          const user = data.leaderboard.find((u: UserPoints) => u.userEmail === userEmail)
          if (user) setUserRank(user)
        }
      }
    } catch (error) {
      console.error("Failed to load leaderboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "ذهبي"
    if (rank === 2) return "فضي"
    if (rank === 3) return "برونزي"
    return `المركز ${rank}`
  }

  const UserCard = ({ user, highlight = false }: { user: UserPoints; highlight?: boolean }) => (
    <Card className={`p-6 ${highlight ? "border-primary border-2" : ""}`}>
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">{getRankIcon(user.rank)}</div>

        <Avatar className="h-12 w-12">
          <AvatarFallback className="text-lg font-semibold">
            {(user.userName || user.userEmail)[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-semibold truncate">{user.userName || user.userEmail}</p>
            {user.rank <= 3 && (
              <Badge variant={user.rank === 1 ? "default" : "secondary"} className="text-xs">
                {getRankBadge(user.rank)}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4" />
              {user.totalPoints} نقطة
            </span>
            <span className="flex items-center gap-1">
              <Award className="h-4 w-4" />
              {user.achievementsCount} إنجاز
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              {user.uploadsCount} ملف
            </span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-3xl font-bold text-primary">{user.totalPoints}</p>
          <p className="text-xs text-muted-foreground">نقطة</p>
        </div>
      </div>
    </Card>
  )

  if (loading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">جاري التحميل...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">لوحة الصدارة</h1>
          <p className="text-muted-foreground">أفضل المساهمين في المنصة</p>
        </div>
      </div>

      {userRank && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">مركزك</h2>
          <UserCard user={userRank} highlight />
        </div>
      )}

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all">الكل</TabsTrigger>
          <TabsTrigger value="top10">أفضل 10</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {leaderboard.map((user) => (
            <UserCard key={user.userId} user={user} />
          ))}
        </TabsContent>

        <TabsContent value="top10" className="space-y-3">
          {leaderboard.slice(0, 10).map((user) => (
            <UserCard key={user.userId} user={user} />
          ))}
        </TabsContent>
      </Tabs>

      {leaderboard.length === 0 && (
        <Card className="p-12 text-center">
          <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">لا توجد بيانات بعد</p>
        </Card>
      )}
    </div>
  )
}
