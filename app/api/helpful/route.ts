import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

// Track helpful votes separately
const helpfulVotes = new Map<string, Set<string>>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fileId, userEmail } = body

    if (!fileId || !userEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if already voted
    if (!helpfulVotes.has(fileId)) {
      helpfulVotes.set(fileId, new Set())
    }

    const voters = helpfulVotes.get(fileId)!
    if (voters.has(userEmail)) {
      return NextResponse.json({ error: "لقد قمت بالتقييم من قبل" }, { status: 400 })
    }

    voters.add(userEmail)

    // Get file and award points to uploader
    const file = await db.getFileById(fileId)
    if (file) {
      await db.addPoints(file.uploaderEmail, 1)

      // Update user points helpful votes count
      const userPoints = await db.getOrCreateUserPoints(file.uploaderEmail)
      userPoints.helpfulVotes++

      // Check for achievement
      if (userPoints.helpfulVotes >= 10) {
        await db.awardAchievement(file.uploaderEmail, "helpful_contributor")
      }
    }

    return NextResponse.json({ success: true, count: voters.size })
  } catch (error) {
    console.error("Error recording helpful vote:", error)
    return NextResponse.json({ error: "Failed to record vote" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fileId = searchParams.get("fileId")

    if (!fileId) {
      return NextResponse.json({ error: "File ID is required" }, { status: 400 })
    }

    const count = helpfulVotes.get(fileId)?.size || 0

    return NextResponse.json({ count })
  } catch (error) {
    console.error("Error fetching helpful count:", error)
    return NextResponse.json({ error: "Failed to fetch count" }, { status: 500 })
  }
}
