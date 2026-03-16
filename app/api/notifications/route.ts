import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"

const prisma = new PrismaClient()

// Schema for creating a notification
const createNotificationSchema = z.object({
  userId: z.string(),
  type: z.enum([
    "NEW_FOLLOWER",
    "PERSONA_VIEWED",
    "JOB_MATCH",
    "SKILL_ENDORSED",
    "POST_LIKED",
    "POST_COMMENTED",
    "RESUME_DOWNLOADED",
    "JOB_OFFER",
    "SYSTEM",
  ]),
  title: z.string(),
  message: z.string(),
  link: z.string().optional(),
  metadata: z.any().optional(),
})

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") // In a real app, get from auth session
    const limit = parseInt(searchParams.get("limit") || "20")
    const page = parseInt(searchParams.get("page") || "1")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const notifications = await prisma.notification.findMany({
      where: { userId },
      orderBy: [
        { isRead: "asc" }, // Unread first
        { createdAt: "desc" }, // Then newest
      ],
      take: limit,
      skip: (page - 1) * limit,
    })

    const total = await prisma.notification.count({
      where: { userId },
    })

    const unreadCount = await prisma.notification.count({
      where: { userId, isRead: false },
    })

    return NextResponse.json({
      notifications,
      total,
      unreadCount,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("[NOTIFICATIONS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = createNotificationSchema.parse(body)

    const notification = await prisma.notification.create({
      data: validatedData,
    })

    return NextResponse.json(notification, { status: 201 })
  } catch (error) {
    console.error("[NOTIFICATIONS_POST]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") // In a real app, get from auth session

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mark all as read
    await prisma.notification.updateMany({
      where: {
        userId,
        isRead: false,
      },
      data: {
        isRead: true,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[NOTIFICATIONS_PATCH_ALL]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
