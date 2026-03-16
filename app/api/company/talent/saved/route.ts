import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get("companyId")

    if (!companyId) {
      return NextResponse.json({ error: "Company ID is required" }, { status: 400 })
    }

    const savedTalents = await prisma.savedTalent.findMany({
      where: { companyId },
      include: {
        profile: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(savedTalents)
  } catch (error) {
    console.error("[COMPANY_SAVED_TALENT_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

const saveTalentSchema = z.object({
  companyId: z.string(),
  profileId: z.string(),
  note: z.string().optional()
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = saveTalentSchema.parse(body)

    // Check if already saved
    const existing = await prisma.savedTalent.findUnique({
      where: {
        companyId_profileId: {
          companyId: validatedData.companyId,
          profileId: validatedData.profileId
        }
      }
    })

    if (existing) {
      return NextResponse.json({ error: "Talent already saved" }, { status: 400 })
    }

    const savedTalent = await prisma.savedTalent.create({
      data: validatedData
    })

    return NextResponse.json(savedTalent, { status: 201 })
  } catch (error) {
    console.error("[COMPANY_SAVED_TALENT_POST]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Saved Talent ID is required" }, { status: 400 })
    }

    await prisma.savedTalent.delete({
      where: { id }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("[COMPANY_SAVED_TALENT_DELETE]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
