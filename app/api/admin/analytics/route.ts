import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const days = Number.parseInt(searchParams.get("days") || "30")

    // Generate mock analytics data - in production, fetch from database
    const analytics = await generateAnalyticsData(days)

    return NextResponse.json(analytics)
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}

async function generateAnalyticsData(days: number) {
  const now = new Date()
  const uploadsOverTime = []
  const downloadsOverTime = []
  const userActivity = []

  // Generate time series data
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dateStr = date.toLocaleDateString("ar-EG", { month: "short", day: "numeric" })

    uploadsOverTime.push({
      date: dateStr,
      count: Math.floor(Math.random() * 20) + 5,
    })

    downloadsOverTime.push({
      date: dateStr,
      count: Math.floor(Math.random() * 100) + 50,
    })

    userActivity.push({
      date: dateStr,
      users: Math.floor(Math.random() * 50) + 20,
    })
  }

  // Get actual file counts by type
  const files = await db.getFiles({ status: "approved" })

  const filesByType = [
    { type: "امتحان سابق", count: files.filter((f) => f.fileType === "exam").length },
    { type: "تلخيص", count: files.filter((f) => f.fileType === "summary").length },
    { type: "ورق كورس", count: files.filter((f) => f.fileType === "course").length },
  ]

  // Mock data for subjects
  const filesBySubject = [
    { subject: "البرمجة", count: Math.floor(Math.random() * 50) + 20 },
    { subject: "الشبكات", count: Math.floor(Math.random() * 40) + 15 },
    { subject: "قواعد البيانات", count: Math.floor(Math.random() * 35) + 10 },
    { subject: "الذكاء الاصطناعي", count: Math.floor(Math.random() * 30) + 8 },
    { subject: "أمن المعلومات", count: Math.floor(Math.random() * 25) + 5 },
  ]

  // Get top files by downloads
  const sortedFiles = [...files].sort((a, b) => b.downloadsCount - a.downloadsCount).slice(0, 10)

  const topFiles = sortedFiles.map((file) => ({
    title: file.title,
    downloads: file.downloadsCount,
  }))

  return {
    uploadsOverTime,
    downloadsOverTime,
    filesByType,
    filesBySubject,
    topFiles,
    userActivity,
  }
}
