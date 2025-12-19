import { type NextRequest, NextResponse } from "next/server"

// Mock ads storage (shared with route.ts)
declare global {
  var ads: any[]
}

global.ads = global.ads || []

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const adId = params.id
    const body = await request.json()

    const adIndex = global.ads.findIndex((ad) => ad.id === adId)
    if (adIndex === -1) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 })
    }

    global.ads[adIndex] = {
      ...global.ads[adIndex],
      ...body,
      updatedAt: new Date(),
    }

    return NextResponse.json({ ad: global.ads[adIndex] })
  } catch (error) {
    console.error("Error updating ad:", error)
    return NextResponse.json({ error: "Failed to update ad" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const adId = params.id
    const adIndex = global.ads.findIndex((ad) => ad.id === adId)

    if (adIndex === -1) {
      return NextResponse.json({ error: "Ad not found" }, { status: 404 })
    }

    global.ads.splice(adIndex, 1)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting ad:", error)
    return NextResponse.json({ error: "Failed to delete ad" }, { status: 500 })
  }
}
