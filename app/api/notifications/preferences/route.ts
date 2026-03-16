import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

// Mock user preferences for now since we don't have a specific model for it yet
// In a real app, this would query a NotificationPreference table
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Return default preferences
    return NextResponse.json({
      NEW_FOLLOWER: true,
      PERSONA_VIEWED: true,
      JOB_MATCH: true,
      SKILL_ENDORSED: true,
      POST_LIKED: true,
      POST_COMMENTED: true,
      RESUME_DOWNLOADED: true,
      JOB_OFFER: true,
      SYSTEM: true,
    })
  } catch (error) {
    console.error("[NOTIFICATION_PREFERENCES_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { userId, preferences } = body

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // In a real app, save to database
    // await prisma.notificationPreference.upsert({ ... })

    return NextResponse.json({ success: true, preferences })
  } catch (error) {
    console.error("[NOTIFICATION_PREFERENCES_PUT]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
