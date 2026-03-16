import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { z } from "zod"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const company = await prisma.company.findUnique({
      where: { userId },
      include: {
        _count: {
          select: { jobs: true, savedTalents: true }
        }
      }
    })

    if (!company) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 })
    }

    return NextResponse.json(company)
  } catch (error) {
    console.error("[COMPANY_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

const createCompanySchema = z.object({
  userId: z.string(),
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  industry: z.string().optional(),
  size: z.enum(["STARTUP", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]).optional(),
  website: z.string().url().optional().or(z.literal('')),
  location: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = createCompanySchema.parse(body)

    // Check if slug is taken
    const existingCompany = await prisma.company.findUnique({
      where: { slug: validatedData.slug }
    })

    if (existingCompany) {
      return NextResponse.json({ error: "Slug is already taken" }, { status: 400 })
    }

    // Check if user already has a company
    const userCompany = await prisma.company.findUnique({
      where: { userId: validatedData.userId }
    })

    if (userCompany) {
      return NextResponse.json({ error: "User already has a company profile" }, { status: 400 })
    }

    const company = await prisma.company.create({
      data: validatedData
    })

    // Update user role to COMPANY
    await prisma.user.update({
      where: { id: validatedData.userId },
      data: { role: "COMPANY" }
    })

    return NextResponse.json(company, { status: 201 })
  } catch (error) {
    console.error("[COMPANY_POST]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
