import { NextResponse } from "next/server"
import { z } from "zod"

// Simple mock store since Prisma isn't fully set up for all relations yet
const mockRecentSearches: string[] = []

const searchSchema = z.object({
  query: z.string().min(1),
  type: z.enum(["all", "persona", "job", "company", "post"]).default("all")
})

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const type = searchParams.get("type") || "all"

    if (!query) {
      return NextResponse.json({ results: [] })
    }

    // Save to mock recent searches (in a real app, this would be tied to user session)
    if (!mockRecentSearches.includes(query)) {
      mockRecentSearches.unshift(query)
      if (mockRecentSearches.length > 5) mockRecentSearches.pop()
    }

    // Mock search results
    // In a real app, you would use Prisma and PostgreSQL full-text search here:
    // WHERE to_tsvector('english', name || ' ' || bio) @@ plainto_tsquery('english', query)
    
    const results = []

    if (type === "all" || type === "persona") {
      results.push(
        {
          id: "p1",
          type: "persona",
          title: "Somchai Developer",
          subtitle: "Senior Frontend Engineer",
          description: "Expert in React, Next.js, and TypeScript with 5 years experience.",
          url: "/community/persona/p1",
          score: 0.95
        },
        {
          id: "p2",
          type: "persona",
          title: "Wandee UI/UX",
          subtitle: "Product Designer",
          description: "Creating beautiful and accessible user interfaces. Figma expert.",
          url: "/community/persona/p2",
          score: 0.82
        }
      )
    }

    if (type === "all" || type === "job") {
      results.push(
        {
          id: "j1",
          type: "job",
          title: "Senior Full Stack Engineer",
          subtitle: "TechCorp Thailand",
          description: "Looking for an experienced developer for our new product team. Next.js, Prisma, PostgreSQL.",
          url: "/jobs/j1",
          score: 0.91
        }
      )
    }

    if (type === "all" || type === "company") {
      results.push(
        {
          id: "c1",
          type: "company",
          title: "TechCorp Thailand",
          subtitle: "Technology • 50-200 employees",
          description: "Leading software development agency in Bangkok.",
          url: "/company/c1",
          score: 0.88
        }
      )
    }

    // Filter results based on a simple mock string matching
    const filteredResults = results.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) || 
      item.description?.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle?.toLowerCase().includes(query.toLowerCase())
    )

    return NextResponse.json({
      results: filteredResults,
      query,
      type,
      total: filteredResults.length
    })
  } catch (error) {
    console.error("[SEARCH_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
