import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const subjectId = searchParams.get("subjectId")
    const fileType = searchParams.get("fileType")

    const filters: any = {}
    if (status) filters.status = status
    if (subjectId) filters.subjectId = subjectId
    if (fileType) filters.fileType = fileType

    const files = await db.getFiles(filters)

    return NextResponse.json({ files })
  } catch (error) {
    console.error("Error fetching files:", error)
    return NextResponse.json({ error: "Failed to fetch files" }, { status: 500 })
  }
}
