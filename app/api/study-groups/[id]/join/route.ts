import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { userId, userEmail, userName } = body

    if (!userId || !userEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const member = await db.addGroupMember({
      groupId: params.id,
      userId,
      userEmail,
      userName,
      role: "member",
    })

    return NextResponse.json({ member })
  } catch (error: any) {
    console.error("Error joining group:", error)
    return NextResponse.json({ error: error.message || "Failed to join group" }, { status: 500 })
  }
}
