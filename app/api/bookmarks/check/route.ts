import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const fileId = searchParams.get("fileId")

    if (!userId || !fileId) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    const isBookmarked = await db.isBookmarked(userId, fileId)

    return NextResponse.json({ isBookmarked })
  } catch (error) {
    console.error("Error checking bookmark:", error)
    return NextResponse.json({ error: "Failed to check bookmark" }, { status: 500 })
  }
}
