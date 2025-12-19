import { NextResponse } from "next/server"
import { db } from "@/lib/database"
import { authService } from "@/lib/auth"

export async function GET() {
  try {
    // Check if user is admin
    const user = authService.getCurrentUser()
    if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const stats = await db.getStorageStats()
    return NextResponse.json(stats)
  } catch (error) {
    console.error("[v0] Storage stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
