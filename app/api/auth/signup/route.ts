import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import { getUserByEmail, createUser, createSession, createEmailVerification } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const { email, password, name, role } = await request.json()

    if (!email || !password || !name) {
      return NextResponse.json({ success: false, error: "يرجى ملء جميع الحقول المطلوبة" }, { status: 400 })
    }

    if (password.length < 8) {
      return NextResponse.json({ success: false, error: "كلمة المرور يجب أن تكون 8 أحرف على الأقل" }, { status: 400 })
    }

    // Check if user exists
    const existingUser = getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json({ success: false, error: "البريد الإلكتروني مستخدم بالفعل" }, { status: 400 })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Create user
    const user = createUser({
      email,
      password_hash: passwordHash,
      name,
      role: role === "professor" ? "professor" : "student",
    })

    // Create session
    const session = createSession(user.id)

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set("session_token", session.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    })

    // Create email verification
    const { code } = createEmailVerification(email)
    console.log(`[v0] Verification code for ${email}: ${code}`)

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        verified: false,
      },
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ success: false, error: "حدث خطأ أثناء إنشاء الحساب" }, { status: 500 })
  }
}
