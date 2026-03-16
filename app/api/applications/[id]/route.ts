import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { createNotification } from "@/lib/notifications"

const prisma = new PrismaClient()

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id

    const application = await prisma.jobApplication.findUnique({
      where: { id },
      include: {
        job: {
          include: {
            company: true
          }
        },
        persona: true
      }
    })

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json(application)
  } catch (error) {
    console.error("[APPLICATION_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const body = await request.json()
    const { status, note } = body

    // Optional: add validation here

    const application = await prisma.jobApplication.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(note !== undefined && { note })
      },
      include: {
        job: {
          include: {
            company: true
          }
        }
      }
    })

    // If company updating status, notify user
    if (status && status !== "WITHDRAWN" && application.userId) {
      const statusText = 
        status === "VIEWED" ? "กำลังพิจารณา" :
        status === "SHORTLISTED" ? "ผ่านเข้ารอบ" :
        status === "INTERVIEW" ? "เรียกสัมภาษณ์" :
        status === "OFFER" ? "ยื่นข้อเสนอ" :
        status === "REJECTED" ? "ไม่ผ่านการพิจารณา" : status

      await createNotification(
        application.userId,
        "SYSTEM", // Using SYSTEM for now, ideally would have JOB_STATUS_UPDATE
        {
          title: `อัปเดตสถานะการสมัครงาน: ${application.job.title}`,
          message: `บริษัท ${application.job.company.name} ได้เปลี่ยนสถานะใบสมัครของคุณเป็น "${statusText}"`,
          link: `/dashboard/applications/${application.id}`,
        }
      )
    }

    return NextResponse.json(application)
  } catch (error) {
    console.error("[APPLICATION_PATCH]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id

    await prisma.jobApplication.delete({
      where: { id }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("[APPLICATION_DELETE]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
