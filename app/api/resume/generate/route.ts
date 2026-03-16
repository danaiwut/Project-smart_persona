import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import type { Resume } from "@/lib/ai/generate-resume"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { personaId, targetJob, style } = await request.json()

    if (!personaId) {
      return NextResponse.json({ error: "personaId is required" }, { status: 400 })
    }

    const { data: persona, error } = await supabase
      .from("personas")
      .select("*")
      .eq("id", personaId)
      .eq("user_id", user.id)
      .single()

    if (error || !persona) {
      return NextResponse.json({ error: "Persona not found" }, { status: 404 })
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    const resume: Resume = buildResumeFromPersona(persona, profile, targetJob, style)

    return NextResponse.json({ resume })
  } catch (error) {
    console.error("Resume generate error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function buildResumeFromPersona(persona: any, profile: any, targetJob: any, _style: string): Resume {
  const career = persona.career || {}
  const education = persona.education || {}
  const projects = persona.projects || []

  const targetJobNote = targetJob?.title
    ? ` Targeting the role of ${targetJob.title}${targetJob.company ? ` at ${targetJob.company}` : ""}.`
    : ""

  const skills: string[] = career.specializations || []
  const splitAt = Math.ceil(skills.length * 0.7)
  const technicalSkills = skills.slice(0, splitAt)
  const softSkills = skills.slice(splitAt)
  const defaultSoftSkills = ["Communication", "Problem Solving", "Team Collaboration", "Time Management"]

  return {
    personalInfo: {
      name: profile?.full_name || persona.name || "Your Name",
      title: career.title || persona.name || "Professional",
      email: profile?.email || "",
      location: profile?.location || "",
      linkedin: profile?.linkedin || "",
      github: profile?.github || "",
      website: profile?.website || "",
    },
    professionalSummary: `${persona.description || "Experienced professional"}.${targetJobNote} ${career.experience_years ? `With ${career.experience_years} years of experience in ${career.industry || "the industry"}.` : ""}`.trim(),
    experience: career.experience_years
      ? [
          {
            title: career.title || "Professional",
            company: career.industry || "Industry",
            duration: `${career.experience_years > 0 ? `${career.experience_years} years` : "Current"}`,
            description: `Working in ${career.industry || "the industry"} as a ${career.title || "professional"}.`,
            achievements: persona.description
              ? [persona.description.split(".")[0] || "Delivered key projects"]
              : ["Contributed to team success", "Delivered high-quality results"],
          },
        ]
      : [],
    education: education.degree
      ? [
          {
            degree: education.degree,
            field: education.field || "",
            institution: education.institution || "",
            year: education.graduation_year || "",
          },
        ]
      : [],
    skills: {
      technical: technicalSkills.length > 0 ? technicalSkills : ["Professional Skills"],
      soft: softSkills.length > 0 ? softSkills : defaultSoftSkills,
    },
    projects: projects.map((p: any) => ({
      title: p.title,
      description: p.description,
      technologies: Array.isArray(p.technologies) ? p.technologies : [],
      link: p.link,
    })),
  }
}
