import { type NextRequest, NextResponse } from "next/server"
import { nanoid } from "nanoid"

// Mock ads storage
const ads: any[] = [
  {
    id: "1",
    title: "إعلان تجريبي",
    description: "هذا إعلان تجريبي للمنصة",
    imageUrl: "/placeholder.svg?height=200&width=600",
    linkUrl: "https://example.com",
    position: "header",
    isActive: true,
    clicksCount: 45,
    viewsCount: 1250,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ ads })
  } catch (error) {
    console.error("Error fetching ads:", error)
    return NextResponse.json({ error: "Failed to fetch ads" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, imageUrl, linkUrl, position } = body

    const newAd = {
      id: nanoid(),
      title,
      description,
      imageUrl,
      linkUrl,
      position,
      isActive: true,
      clicksCount: 0,
      viewsCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    ads.unshift(newAd)

    return NextResponse.json({ ad: newAd })
  } catch (error) {
    console.error("Error creating ad:", error)
    return NextResponse.json({ error: "Failed to create ad" }, { status: 500 })
  }
}
