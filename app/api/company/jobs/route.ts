import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get("companyId")
    const status = searchParams.get("status") // "active", "paused", "closed"

    if (!companyId) {
      return NextResponse.json({ error: "Company ID is required" }, { status: 400 })
    }

    const whereClause: any = { companyId }
    if (status === "active") whereClause.isActive = true
    if (status === "closed") whereClause.isActive = false

    const jobs = await prisma.job.findMany({
      where: whereClause,
      include: {
        _count: {
          select: { applications: true }
        }
      },
      orderBy: {
        id: "desc" // using id as fallback for createdAt since we didn't add createdAt to Job model
      }
    })

    return NextResponse.json(jobs)
  } catch (error) {
    console.error("[COMPANY_JOBS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

const createJobSchema = z.object({
  companyId: z.string(),
  title: z.string().min(3),
  description: z.string().min(10),
  isActive: z.boolean().default(true),
  // Additional fields would go here based on a complete Job model
  // but we are using the minimal Job model defined in schema.prisma
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = createJobSchema.parse(body)

    const job = await prisma.job.create({
      data: validatedData
    })

    return NextResponse.json(job, { status: 201 })
  } catch (error) {
    console.error("[COMPANY_JOBS_POST]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
