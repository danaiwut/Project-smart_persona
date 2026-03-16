import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const skills = searchParams.getAll("skills")
    
    // In a real app, you would use PostgreSQL full-text search here
    // For this implementation we'll use a simple contains search
    
    const whereClause: any = {}
    
    if (query) {
      whereClause.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } }
      ]
    }
    
    // Note: To filter by skills we would need a JSON or relation check
    // which is complex to mock without the full schema implementation
    
    const personas = await prisma.persona.findMany({
      where: whereClause,
      take: 20
    })

    return NextResponse.json(personas)
  } catch (error) {
    console.error("[COMPANY_TALENT_SEARCH_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
