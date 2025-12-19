import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const groupFiles = await db.getGroupFiles(params.id)

    // Fetch file details for each shared file
    const filesWithDetails = await Promise.all(
      groupFiles.map(async (gf) => {
        const file = await db.getFileById(gf.fileId)
        return {
          ...gf,
          file: file
            ? {
                id: file.id,
                title: file.title,
                fileType: file.fileType,
              }
            : null,
        }
      }),
    )

    return NextResponse.json({ files: filesWithDetails })
  } catch (error) {
    console.error("Error fetching group files:", error)
    return NextResponse.json({ error: "Failed to fetch files" }, { status: 500 })
  }
}
