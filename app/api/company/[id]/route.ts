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

    const company = await prisma.company.findUnique({
      where: { id },
      include: {
        _count: {
          select: { jobs: true }
        }
      }
    })

    if (!company) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 })
    }

    return NextResponse.json(company)
  } catch (error) {
    console.error("[COMPANY_GET_ID]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

const updateCompanySchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
  industry: z.string().optional(),
  size: z.enum(["STARTUP", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]).optional(),
  website: z.string().url().optional().or(z.literal('')),
  location: z.string().optional(),
  logo: z.string().url().optional().or(z.literal('')),
  cover: z.string().url().optional().or(z.literal('')),
})

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    const body = await request.json()
    const validatedData = updateCompanySchema.parse(body)

    const company = await prisma.company.update({
      where: { id },
      data: validatedData
    })

    return NextResponse.json(company)
  } catch (error) {
    console.error("[COMPANY_PUT_ID]", error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data", details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id
    
    // In a real app, you might want to check permissions first
    // and decide whether to delete related records (jobs, applications)
    // or just mark the company as inactive

    await prisma.company.delete({
      where: { id }
    })

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error("[COMPANY_DELETE_ID]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
