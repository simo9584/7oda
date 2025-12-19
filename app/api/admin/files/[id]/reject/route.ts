import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getSessionByToken, getUserById, getFileById, updateFileStatus } from "@/lib/db"
import { sendFileRejectedEmail } from "@/lib/email"

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params

    // Check admin authentication
    const cookieStore = await cookies()
    const token = cookieStore.get("session_token")?.value

    if (!token) {
      return NextResponse.json({ success: false, error: "غير مصرح" }, { status: 401 })
    }

    const session = getSessionByToken(token)
    if (!session) {
      return NextResponse.json({ success: false, error: "جلسة غير صالحة" }, { status: 401 })
    }

    const admin = getUserById(session.user_id)
    if (!admin || (admin.role !== "admin" && admin.role !== "super_admin")) {
      return NextResponse.json({ success: false, error: "غير مصرح" }, { status: 403 })
    }

    // Get file
    const file = getFileById(id)
    if (!file) {
      return NextResponse.json({ success: false, error: "الملف غير موجود" }, { status: 404 })
    }

    const { adminNote } = await request.json().catch(() => ({}))

    // Update file status
    updateFileStatus(id, "rejected", admin.id, adminNote)

    // Send email notification
    await sendFileRejectedEmail(file.uploader_email, file.title, adminNote)

    return NextResponse.json({ success: true, message: "تم رفض الملف" })
  } catch (error) {
    console.error("Reject file error:", error)
    return NextResponse.json({ success: false, error: "حدث خطأ" }, { status: 500 })
  }
}
