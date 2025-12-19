import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getSessionByToken, getUserById } from "@/lib/db"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("session_token")?.value

    if (!token) {
      return NextResponse.json({ user: null })
    }

    // Get session from database
    const session = getSessionByToken(token)
    if (!session) {
      return NextResponse.json({ user: null })
    }

    // Get user from database
    const user = getUserById(session.user_id)
    if (!user) {
      return NextResponse.json({ user: null })
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        verified: user.verified === 1,
        points: user.points,
        rank: user.rank,
      },
    })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json({ user: null })
  }
}
