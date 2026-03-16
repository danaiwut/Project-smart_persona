import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const stage = searchParams.get("stage")

    const whereClause: any = { jobId: id }
    if (status) whereClause.status = status
    if (stage) whereClause.stage = stage

    const applications = await prisma.jobApplication.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true
          }
        },
        persona: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(applications)
  } catch (error) {
    console.error("[COMPANY_JOB_APPLICATIONS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
