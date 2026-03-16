import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") // In real app, get from auth session
    const status = searchParams.get("status")
    const limit = parseInt(searchParams.get("limit") || "10")
    const page = parseInt(searchParams.get("page") || "1")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const whereClause: any = { userId }
    if (status && status !== "ALL") {
      if (status === "ACTIVE") {
        whereClause.status = { in: ["APPLIED", "VIEWED", "SHORTLISTED", "INTERVIEW", "OFFER"] }
      } else if (status === "ARCHIVED") {
        whereClause.status = { in: ["REJECTED", "HIRED"] }
      } else {
        whereClause.status = status
      }
    }

    const applications = await prisma.jobApplication.findMany({
      where: whereClause,
      include: {
        job: {
          include: {
            company: {
              select: {
                id: true,
                name: true,
                logo: true,
                location: true
              }
            }
          }
        },
        persona: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        updatedAt: "desc"
      },
      take: limit,
      skip: (page - 1) * limit
    })

    const total = await prisma.jobApplication.count({
      where: whereClause
    })

    // Get stats
    const stats = await prisma.jobApplication.groupBy({
      by: ['status'],
      where: { userId },
      _count: true
    })

    const statsObj = {
      TOTAL: 0,
      APPLIED: 0,
      VIEWED: 0,
      SHORTLISTED: 0,
      REJECTED: 0,
      WITHDRAWN: 0,
      INTERVIEW: 0,
      OFFER: 0,
      HIRED: 0,
      ACTIVE: 0
    }

    stats.forEach(stat => {
      statsObj[stat.status as keyof typeof statsObj] = stat._count
      statsObj.TOTAL += stat._count
      
      if (["APPLIED", "VIEWED", "SHORTLISTED", "INTERVIEW", "OFFER"].includes(stat.status)) {
        statsObj.ACTIVE += stat._count
      }
    })

    return NextResponse.json({
      applications,
      stats: statsObj,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error("[APPLICATIONS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
