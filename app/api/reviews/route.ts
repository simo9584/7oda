import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { nanoid } from "nanoid"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fileId = searchParams.get("fileId")

    if (!fileId) {
      return NextResponse.json({ error: "File ID is required" }, { status: 400 })
    }

    const reviews = await db.getReviewsByFileId(fileId)

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fileId, rating, title, content } = body

    if (!fileId || !rating || !title || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Mock user data - in production, get from session
    const userId = nanoid()
    const userEmail = "user@example.com"
    const userName = "مستخدم"

    const review = await db.createReview({
      id: nanoid(),
      fileId,
      userId,
      userEmail,
      userName,
      rating,
      title,
      content,
      helpfulCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return NextResponse.json({ review })
  } catch (error) {
    console.error("Error creating review:", error)
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 })
  }
}
