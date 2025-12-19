import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { getDb, isDatabaseInitialized, markDatabaseInitialized, setSetting } from "@/lib/db"
import { hashPassword } from "@/lib/auth-db"
import { generateSecureId } from "@/lib/security"

export async function POST(request: Request) {
  try {
    // Check if already installed
    if (isDatabaseInitialized()) {
      return NextResponse.json({ success: false, error: "المنصة مثبتة بالفعل" }, { status: 400 })
    }

    const data = await request.json()

    // Validate required fields
    if (!data.platformNameAr || !data.adminName || !data.adminEmail || !data.adminPassword) {
      return NextResponse.json({ success: false, error: "يرجى ملء جميع الحقول المطلوبة" }, { status: 400 })
    }

    // Read and execute schema
    const schemaPath = path.join(process.cwd(), "scripts", "001-schema.sql")
    const seedAchievementsPath = path.join(process.cwd(), "scripts", "002-seed-achievements.sql")
    const seedSubjectsPath = path.join(process.cwd(), "scripts", "003-seed-subjects.sql")

    const schema = fs.readFileSync(schemaPath, "utf-8")
    const seedAchievements = fs.readFileSync(seedAchievementsPath, "utf-8")
    const seedSubjects = fs.readFileSync(seedSubjectsPath, "utf-8")

    const db = getDb()

    // Execute schema
    db.exec(schema)
    db.exec(seedAchievements)
    db.exec(seedSubjects)

    // Create admin user
    const passwordHash = await hashPassword(data.adminPassword)
    const adminId = generateSecureId()
    const now = new Date().toISOString()

    db.prepare(`
      INSERT INTO users (id, email, password_hash, name, role, verified, created_at, updated_at)
      VALUES (?, ?, ?, ?, 'super_admin', 1, ?, ?)
    `).run(adminId, data.adminEmail, passwordHash, data.adminName, now, now)

    // Save platform settings
    setSetting("platform_name", data.platformName || "Zeitouna")
    setSetting("platform_name_ar", data.platformNameAr)
    setSetting("platform_logo", data.platformLogo || "🎓")

    // Save SMTP settings if provided
    if (data.smtpHost) {
      setSetting("smtp_host", data.smtpHost)
      setSetting("smtp_port", data.smtpPort || "587")
      setSetting("smtp_user", data.smtpUser || "")
      setSetting("smtp_pass", data.smtpPass || "")
      setSetting("smtp_from", data.smtpFrom || "")
    }

    // Mark as initialized
    markDatabaseInitialized()

    return NextResponse.json({ success: true, message: "تم تثبيت المنصة بنجاح" })
  } catch (error) {
    console.error("Installation error:", error)
    return NextResponse.json({ success: false, error: "حدث خطأ أثناء التثبيت" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const isInstalled = isDatabaseInitialized()
    return NextResponse.json({ installed: isInstalled })
  } catch {
    return NextResponse.json({ installed: false })
  }
}
