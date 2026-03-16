export interface Resume {
  personalInfo: {
    name: string
    title: string
    email?: string
    phone?: string
    location?: string
    linkedin?: string
    github?: string
    website?: string
  }
  professionalSummary: string
  experience: Array<{
    title: string
    company: string
    duration: string
    description: string
    achievements: string[]
  }>
  education: Array<{
    degree: string
    field: string
    institution: string
    year: number | string
  }>
  skills: {
    technical: string[]
    soft: string[]
  }
  certifications?: Array<{
    name: string
    issuer: string
    year: string
  }>
  projects?: Array<{
    title: string
    description: string
    technologies: string[]
    link?: string
  }>
}

export type ResumeStyle = "professional" | "creative" | "technical" | "executive"

export interface GenerateResumeParams {
  personaId: string
  targetJob?: {
    title: string
    company: string
    description: string
  }
  style: ResumeStyle
}
