import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const folder = searchParams.get("folder")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const bookmarks = await db.getBookmarks(userId, folder || undefined)

    // Fetch file details for each bookmark
    const bookmarksWithFiles = await Promise.all(
      bookmarks.map(async (bookmark) => {
        const file = await db.getFileById(bookmark.fileId)
        return {
          ...bookmark,
          file,
        }
      }),
    )

    return NextResponse.json({ bookmarks: bookmarksWithFiles })
  } catch (error) {
    console.error("Error fetching bookmarks:", error)
    return NextResponse.json({ error: "Failed to fetch bookmarks" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, userEmail, fileId, folderName } = body

    if (!userId || !userEmail || !fileId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const bookmark = await db.createBookmark({
      userId,
      userEmail,
      fileId,
      folderName,
    })

    return NextResponse.json({ bookmark })
  } catch (error: any) {
    console.error("Error creating bookmark:", error)
    return NextResponse.json({ error: error.message || "Failed to create bookmark" }, { status: 500 })
  }
}
