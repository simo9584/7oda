import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const fileId = params.id
    await db.incrementDownload(fileId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error incrementing download:", error)
    return NextResponse.json({ error: "Failed to increment download" }, { status: 500 })
  }
}
