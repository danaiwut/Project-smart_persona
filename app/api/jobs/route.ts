import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "10")
    const page = parseInt(searchParams.get("page") || "1")

    const jobs = await prisma.job.findMany({
      where: {
        isActive: true
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            logo: true,
            location: true,
            industry: true
          }
        }
      },
      take: limit,
      skip: (page - 1) * limit,
      orderBy: {
        id: "desc" // fallback for createdAt
      }
    })

    const total = await prisma.job.count({
      where: { isActive: true }
    })

    return NextResponse.json({
      jobs,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error("[JOBS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
