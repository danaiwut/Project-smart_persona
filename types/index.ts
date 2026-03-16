export type NotificationType =
  | "NEW_FOLLOWER"
  | "PERSONA_VIEWED"
  | "JOB_MATCH"
  | "SKILL_ENDORSED"
  | "POST_LIKED"
  | "POST_COMMENTED"
  | "RESUME_DOWNLOADED"
  | "JOB_OFFER"
  | "SYSTEM"

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  link?: string | null
  isRead: boolean
  metadata?: any | null
  createdAt: Date
}

export interface NotificationPreferences {
  [key: string]: boolean
}

export type CompanySize =
  | "STARTUP" // 1-10
  | "SMALL" // 11-50
  | "MEDIUM" // 51-200
  | "LARGE" // 201-1000
  | "ENTERPRISE" // 1000+

export interface Company {
  id: string
  userId: string
  name: string
  slug: string
  logo?: string | null
  cover?: string | null
  description?: string | null
  industry?: string | null
  size?: CompanySize | null
  website?: string | null
  location?: string | null
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SavedTalent {
  id: string
  companyId: string
  profileId: string
  note?: string | null
  createdAt: Date
}

export type ApplicationStatus =
  | "APPLIED"
  | "VIEWED"
  | "SHORTLISTED"
  | "REJECTED"
  | "WITHDRAWN"

export type HiringStage =
  | "APPLIED"
  | "REVIEWED"
  | "INTERVIEW"
  | "OFFER"
  | "HIRED"

export interface JobApplication {
  id: string
  jobId: string
  userId: string
  personaId: string
  resumeUrl?: string | null
  coverLetter?: string | null
  status: ApplicationStatus
  stage: HiringStage
  note?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface SearchResult {
  id: string
  type: "persona" | "job" | "company" | "post"
  title: string
  subtitle?: string
  description?: string
  imageUrl?: string
  url: string
  score?: number
}

export interface SearchSuggestion {
  text: string
  type: "skill" | "job" | "company"
}

export interface SearchFilters {
  query: string
  type: "all" | "persona" | "job" | "company" | "post"
  page?: number
  limit?: number
}
