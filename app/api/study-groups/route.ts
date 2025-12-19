import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const subjectId = searchParams.get("subjectId")

    const groups = await db.getStudyGroups(subjectId || undefined)

    return NextResponse.json({ groups })
  } catch (error) {
    console.error("Error fetching study groups:", error)
    return NextResponse.json({ error: "Failed to fetch groups" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, subjectId, creatorId, creatorEmail, isPublic } = body

    if (!name || !subjectId || !creatorId || !creatorEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const group = await db.createStudyGroup({
      name,
      description,
      subjectId,
      creatorId,
      creatorEmail,
      isPublic: isPublic !== false,
    })

    return NextResponse.json({ group })
  } catch (error) {
    console.error("Error creating study group:", error)
    return NextResponse.json({ error: "Failed to create group" }, { status: 500 })
  }
}
