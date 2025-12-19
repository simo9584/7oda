import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const members = await db.getGroupMembers(params.id)

    return NextResponse.json({ members })
  } catch (error) {
    console.error("Error fetching group members:", error)
    return NextResponse.json({ error: "Failed to fetch members" }, { status: 500 })
  }
}
