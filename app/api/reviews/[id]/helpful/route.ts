import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { nanoid } from "nanoid"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const reviewId = params.id

    // Mock user data - in production, get from session or IP
    const userId = nanoid()
    const ipAddress = request.headers.get("x-forwarded-for") || "unknown"

    await db.addReviewHelpful({
      id: nanoid(),
      reviewId,
      userId,
      ipAddress,
      createdAt: new Date(),
    })

    await db.incrementReviewHelpful(reviewId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error adding helpful vote:", error)
    return NextResponse.json({ error: "Failed to add vote" }, { status: 500 })
  }
}
