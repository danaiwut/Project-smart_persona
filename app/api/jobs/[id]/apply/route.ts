import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"
import { createNotification } from "@/lib/notifications"

const prisma = new PrismaClient()

const applySchema = z.object({
  userId: z.string(),
  personaId: z.string(),
  resumeUrl: z.string().optional(),
  coverLetter: z.string().optional()
})

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const jobId = params.id
    const body = await request.json()
    const validatedData = applySchema.parse(body)

    // Check if job exists and is active
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: {
        company: true
      }
    })

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 })
    }

    if (!job.isActive) {
      return NextResponse.json({ error: "This job is no longer accepting applications" }, { status: 400 })
    }

    // Check if user already applied
    const existingApplication = await prisma.jobApplication.findUnique({
      where: {
        jobId_userId: {
          jobId,
          userId: validatedData.userId
        }
      }
    })

    if (existingApplication) {
      return NextResponse.json({ error: "You have already applied to this job" }, { status: 400 })
    }

    // Create application
    const application = await prisma.jobApplication.create({
      data: {
        jobId,
        ...validatedData
      }
    })

    // Notify company about new application
    await createNotification(
      job.company.userId, // Send notification to the company's user account
      "JOB_MATCH",
      {
        title: "ผู้สมัครใหม่: " + job.title,
        message: "มีผู้ยื่นใบสมัครสำหรับตำแหน่งที่คุณเปิดรับ",
        link: `/company/jobs/${job.id}/applications`,
      }
    )

    return NextResponse.json(application, { status: 201 })
  } catch (error) {
    console.error("[JOB_APPLY_POST]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
