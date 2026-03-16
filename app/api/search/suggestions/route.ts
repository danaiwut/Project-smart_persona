import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || ""
    
    // Very simple mock suggestions
    const suggestions = []
    
    const allSkills = ["React", "Next.js", "TypeScript", "Node.js", "Python", "UI/UX", "Figma", "Tailwind CSS"]
    const allJobs = ["Frontend Developer", "Backend Developer", "Full Stack Engineer", "Product Manager", "Data Scientist"]
    const allCompanies = ["TechCorp Thailand", "Startup Inc.", "Global Solutions", "FinTech Asia"]

    if (query.length > 0) {
      const q = query.toLowerCase()
      
      allSkills.filter(s => s.toLowerCase().includes(q)).slice(0, 3).forEach(s => 
        suggestions.push({ text: s, type: "skill" })
      )
      
      allJobs.filter(j => j.toLowerCase().includes(q)).slice(0, 3).forEach(j => 
        suggestions.push({ text: j, type: "job" })
      )
      
      allCompanies.filter(c => c.toLowerCase().includes(q)).slice(0, 3).forEach(c => 
        suggestions.push({ text: c, type: "company" })
      )
    } else {
      // Default trending suggestions
      suggestions.push(
        { text: "React", type: "skill" },
        { text: "Frontend Developer", type: "job" },
        { text: "TechCorp Thailand", type: "company" }
      )
    }

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error("[SEARCH_SUGGESTIONS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
