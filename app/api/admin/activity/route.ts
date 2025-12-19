import { type NextRequest, NextResponse } from "next/server"

// Mock activity log data
const generateMockActivities = (count: number) => {
  const actions = [
    "file_upload",
    "file_download",
    "file_delete",
    "file_approve",
    "file_reject",
    "user_login",
    "user_register",
    "settings_update",
    "subject_create",
    "review_create",
    "comment_create",
    "file_view",
  ]

  const users = ["admin@university.edu", "student1@university.edu", "professor@university.edu", "user@university.edu"]

  const details = {
    file_upload: "تم رفع ملف جديد: امتحان الميدترم 2024",
    file_download: "تم تحميل ملف: تلخيص الشابتر الأول",
    file_delete: "تم حذف ملف: ملف قديم",
    file_approve: "تم قبول ملف: امتحان الفاينال 2023",
    file_reject: "تم رفض ملف: محتوى غير مناسب",
    user_login: "تسجيل دخول ناجح",
    user_register: "تسجيل مستخدم جديد",
    settings_update: "تحديث إعدادات المنصة",
    subject_create: "إضافة مادة جديدة: الخوارزميات",
    review_create: "إضافة مراجعة لملف",
    comment_create: "إضافة تعليق على ملف",
    file_view: "مشاهدة تفاصيل ملف",
  }

  const activities = []

  for (let i = 0; i < count; i++) {
    const action = actions[Math.floor(Math.random() * actions.length)]
    const createdAt = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Last 7 days

    activities.push({
      id: `activity-${i}`,
      userId: `user-${Math.floor(Math.random() * 4)}`,
      userEmail: users[Math.floor(Math.random() * users.length)],
      action,
      entityType: action.startsWith("file") ? "file" : action.startsWith("user") ? "user" : "subject",
      entityId: `entity-${Math.floor(Math.random() * 100)}`,
      details: details[action as keyof typeof details],
      ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      createdAt,
    })
  }

  return activities.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const filter = searchParams.get("filter") || "all"

    let activities = generateMockActivities(50)

    // Apply filter
    if (filter === "files") {
      activities = activities.filter((a) => a.action.startsWith("file"))
    } else if (filter === "users") {
      activities = activities.filter((a) => a.action.startsWith("user"))
    } else if (filter === "settings") {
      activities = activities.filter((a) => a.action.includes("settings") || a.action.includes("subject"))
    }

    return NextResponse.json({ activities })
  } catch (error) {
    console.error("Error fetching activities:", error)
    return NextResponse.json({ error: "Failed to fetch activities" }, { status: 500 })
  }
}
