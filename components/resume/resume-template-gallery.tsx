"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { FileText, Eye, Download, Briefcase, Code, Award, Palette } from "lucide-react"
import type { Profile } from "@/lib/types"

interface ResumeTemplateGalleryProps {
  personas: any[]
  profile: Profile | null
}

const TEMPLATES = [
  {
    id: "modern-clean",
    name: "Modern Clean",
    description: "Minimalist design with clean lines and ample white space. Best for corporate roles.",
    icon: Briefcase,
    tags: ["Professional", "Corporate", "Minimal"],
    color: "#8B5A2B",
    preview: "Two-column layout with subtle brown accents",
  },
  {
    id: "tech-focused",
    name: "Tech Focused",
    description: "Skills-forward layout emphasizing technical competencies and projects.",
    icon: Code,
    tags: ["Technical", "IT", "Engineering"],
    color: "#2563eb",
    preview: "Skills bar charts, project highlights, GitHub-style activity",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Formal, leadership-focused template with achievement highlights.",
    icon: Award,
    tags: ["Executive", "Leadership", "C-Suite"],
    color: "#1e293b",
    preview: "Single-column, metrics-driven, authoritative typography",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold design with color accents. Perfect for design, marketing, and creative roles.",
    icon: Palette,
    tags: ["Creative", "Design", "Marketing"],
    color: "#7c3aed",
    preview: "Sidebar with portfolio highlights, vibrant color scheme",
  },
]

export function ResumeTemplateGallery({ personas, profile }: ResumeTemplateGalleryProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string>("")

  const handleUseTemplate = async (templateId: string) => {
    if (!selectedPersonaId) {
      setError("Please select a resume profile first")
      return
    }
    setError("")
    setIsGenerating(true)
    setSelectedTemplate(templateId)

    try {
      const response = await fetch("/api/resume/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: selectedPersonaId,
          style: templateId,
          template: templateId,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate resume")

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `resume-${templateId}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError("Failed to generate resume with this template. Please try again.")
    } finally {
      setIsGenerating(false)
      setSelectedTemplate(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Profile selector */}
      <div className="flex items-end gap-4 p-4 bg-[#f4eee9] rounded-lg border border-[#e6d5c5]">
        <div className="flex-1 space-y-2">
          <Label className="text-sm font-medium text-[#382418]">Select Resume Profile</Label>
          <Select value={selectedPersonaId} onValueChange={setSelectedPersonaId}>
            <SelectTrigger className="bg-white border-[#e6d5c5]">
              <SelectValue placeholder="Choose a profile to use for your resume" />
            </SelectTrigger>
            <SelectContent>
              {personas.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name} {p.career?.title ? `— ${p.career.title}` : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {personas.length === 0 && (
          <p className="text-sm text-[#8a6c57]">
            No profiles yet.{" "}
            <a href="/dashboard/personas/new" className="text-[#8B5A2B] hover:underline font-medium">
              Create one first →
            </a>
          </p>
        )}
      </div>

      {error && (
        <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
          {error}
        </div>
      )}

      {/* Template grid */}
      <div className="grid gap-5 sm:grid-cols-2">
        {TEMPLATES.map((template) => {
          const Icon = template.icon
          const isThisGenerating = isGenerating && selectedTemplate === template.id

          return (
            <Card
              key={template.id}
              className={`border-2 transition-all cursor-pointer hover:shadow-md ${
                selectedTemplate === template.id
                  ? "border-[#8B5A2B] shadow-md"
                  : "border-[#e6d5c5] hover:border-[#8B5A2B]/40"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                    style={{ backgroundColor: `${template.color}20` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: template.color }} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {template.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-[#f4eee9] text-[#8a6c57]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <CardTitle className="text-base font-semibold text-[#382418] mt-2">{template.name}</CardTitle>
                <CardDescription className="text-sm text-[#8a6c57]">{template.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="mb-4 rounded-md bg-[#f4eee9] p-3 text-xs text-[#8a6c57] border border-[#e6d5c5]">
                  <div className="flex items-center gap-2 mb-1">
                    <Eye className="h-3.5 w-3.5" />
                    <span className="font-medium text-[#382418]">Layout Preview</span>
                  </div>
                  {template.preview}
                </div>
                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-[#8B5A2B] hover:bg-[#7a4e25] text-white text-sm"
                    size="sm"
                    disabled={isGenerating || !selectedPersonaId}
                    onClick={() => handleUseTemplate(template.id)}
                  >
                    {isThisGenerating ? (
                      <>
                        <FileText className="mr-1.5 h-3.5 w-3.5 animate-pulse" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Download className="mr-1.5 h-3.5 w-3.5" />
                        Use Template
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="text-center text-sm text-[#8a6c57] p-4 bg-[#f4eee9] rounded-lg border border-[#e6d5c5]">
        More templates coming soon. Want to suggest one?{" "}
        <a href="/community" className="text-[#8B5A2B] hover:underline font-medium">Share in the community →</a>
      </div>
    </div>
  )
}
