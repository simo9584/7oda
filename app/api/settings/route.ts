import { NextResponse } from "next/server"
import { getSetting, setSetting } from "@/lib/db"

export async function GET() {
  try {
    const settings = {
      name: getSetting("platform_name") || "Zeitouna",
      nameAr: getSetting("platform_name_ar") || "الزيتونة",
      description: getSetting("platform_description") || "Academic Knowledge Sharing Platform",
      descriptionAr: getSetting("platform_description_ar") || "منصة مشاركة المعرفة الأكاديمية",
      logo: getSetting("platform_logo") || "🎓",
      email: getSetting("platform_email") || "support@zeitouna.edu",
      phone: getSetting("platform_phone") || "",
    }

    return NextResponse.json({ success: true, settings })
  } catch (error) {
    console.error("Error fetching settings:", error)
    return NextResponse.json(
      {
        success: true,
        settings: {
          name: "Zeitouna",
          nameAr: "الزيتونة",
          description: "Academic Knowledge Sharing Platform",
          descriptionAr: "منصة مشاركة المعرفة الأكاديمية",
          logo: "🎓",
          email: "support@zeitouna.edu",
          phone: "",
        },
      },
      { status: 200 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    if (data.name) setSetting("platform_name", data.name)
    if (data.nameAr) setSetting("platform_name_ar", data.nameAr)
    if (data.description) setSetting("platform_description", data.description)
    if (data.descriptionAr) setSetting("platform_description_ar", data.descriptionAr)
    if (data.logo) setSetting("platform_logo", data.logo)
    if (data.email) setSetting("platform_email", data.email)
    if (data.phone) setSetting("platform_phone", data.phone)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving settings:", error)
    return NextResponse.json({ success: false, error: "فشل حفظ الإعدادات" }, { status: 500 })
  }
}
