"use client"

import { useEffect, useState } from "react"
import { Award, Lock, CheckCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface Achievement {
  id: string
  type: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  icon: string
  points: number
}

interface UserAchievement {
  achievementType: string
  earnedAt: Date
}

export default function AchievementsPage() {
  const [allAchievements, setAllAchievements] = useState<Achievement[]>([])
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPoints, setTotalPoints] = useState(0)

  useEffect(() => {
    loadAchievements()
  }, [])

  const loadAchievements = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail")

      const [allResponse, userResponse] = await Promise.all([
        fetch("/api/achievements"),
        userEmail ? fetch(`/api/achievements/user?userId=${userEmail}`) : Promise.resolve(null),
      ])

      if (allResponse.ok) {
        const data = await allResponse.json()
        setAllAchievements(data.achievements)
      }

      if (userResponse && userResponse.ok) {
        const data = await userResponse.json()
        setUserAchievements(data.achievements)

        // Calculate total points from earned achievements
        const points = data.achievements.reduce((sum: number, ua: UserAchievement) => {
          const achievement = allAchievements.find((a) => a.type === ua.achievementType)
          return sum + (achievement?.points || 0)
        }, 0)
        setTotalPoints(points)
      }
    } catch (error) {
      console.error("Failed to load achievements:", error)
    } finally {
      setLoading(false)
    }
  }

  const isEarned = (achievementType: string) => {
    return userAchievements.some((ua) => ua.achievementType === achievementType)
  }

  const earnedCount = userAchievements.length
  const totalCount = allAchievements.length
  const progress = totalCount > 0 ? (earnedCount / totalCount) * 100 : 0

  if (loading) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-8">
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
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Award className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">الإنجازات</h1>
          <p className="text-muted-foreground">اكسب الشارات والنقاط بمساهماتك</p>
        </div>
      </div>

      <Card className="p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold">تقدمك</h3>
            <p className="text-sm text-muted-foreground">
              {earnedCount} من {totalCount} إنجازات
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-primary">{totalPoints}</p>
            <p className="text-sm text-muted-foreground">نقطة</p>
          </div>
        </div>
        <Progress value={progress} className="h-3" />
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {allAchievements.map((achievement) => {
          const earned = isEarned(achievement.type)
          return (
            <Card
              key={achievement.id}
              className={`p-6 ${earned ? "border-primary bg-primary/5" : "opacity-60 grayscale"}`}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl flex-shrink-0">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{achievement.titleAr}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.descriptionAr}</p>
                    </div>
                    {earned ? (
                      <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    ) : (
                      <Lock className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                  <Badge variant={earned ? "default" : "secondary"} className="mt-2">
                    +{achievement.points} نقطة
                  </Badge>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {allAchievements.length === 0 && (
        <Card className="p-12 text-center">
          <Award className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">لا توجد إنجازات متاحة حالياً</p>
        </Card>
      )}
    </div>
  )
}
