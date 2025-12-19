import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { getSessionByToken, getUserById, createFile, getSubjectById } from "@/lib/db"
import { generateSecureId } from "@/lib/security"

const UPLOAD_DIR = process.env.UPLOAD_DIR || "./uploads"
const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

export async function POST(request: Request) {
  try {
    // Check authentication
    const cookieStore = await cookies()
    const token = cookieStore.get("session_token")?.value

    let userId = ""
    let userEmail = ""

    if (token) {
      const session = getSessionByToken(token)
      if (session) {
        const user = getUserById(session.user_id)
        if (user) {
          userId = user.id
          userEmail = user.email
        }
      }
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const subjectId = formData.get("subjectId") as string
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const fileType = formData.get("fileType") as "exam" | "summary" | "course"
    const uploaderEmail = (formData.get("uploaderEmail") as string) || userEmail

    // Validation
    if (!file || !subjectId || !title || !fileType || !uploaderEmail) {
      return NextResponse.json({ success: false, error: "جميع الحقول المطلوبة يجب ملؤها" }, { status: 400 })
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ success: false, error: "يجب أن يكون الملف بصيغة PDF" }, { status: 400 })
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ success: false, error: "حجم الملف يجب أن يكون أقل من 50 ميجابايت" }, { status: 400 })
    }

    // Check subject exists
    const subject = getSubjectById(subjectId)
    if (!subject) {
      return NextResponse.json({ success: false, error: "المادة غير موجودة" }, { status: 400 })
    }

    // Create upload directory if it doesn't exist
    const uploadPath = path.join(process.cwd(), UPLOAD_DIR, subjectId)
    await mkdir(uploadPath, { recursive: true })

    // Generate unique filename
    const fileId = generateSecureId()
    const fileName = `${fileId}.pdf`
    const filePath = path.join(uploadPath, fileName)
    const fileUrl = `/uploads/${subjectId}/${fileName}`

    // Save file to disk
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filePath, buffer)

    // Create file record in database
    const dbFile = createFile({
      subject_id: subjectId,
      title,
      description: description || undefined,
      file_url: fileUrl,
      file_size: file.size,
      file_type: fileType,
      uploader_id: userId || uploaderEmail,
      uploader_email: uploaderEmail,
    })

    return NextResponse.json({
      success: true,
      message: "تم رفع الملف بنجاح وسيتم مراجعته قريباً",
      file: {
        id: dbFile.id,
        title: dbFile.title,
        status: dbFile.status,
      },
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ success: false, error: "حدث خطأ أثناء رفع الملف" }, { status: 500 })
  }
}
