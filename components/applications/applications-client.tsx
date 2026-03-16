"use client"

import { useState } from "react"
import { FolderOpen, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

interface ApplicationsClientProps {
  applications: any[]
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  APPLIED: { label: "Applied", color: "bg-blue-50 text-blue-700 border-blue-200" },
  VIEWED: { label: "Viewed", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  SHORTLISTED: { label: "Shortlisted", color: "bg-green-50 text-green-700 border-green-200" },
  REJECTED: { label: "Rejected", color: "bg-red-50 text-red-700 border-red-200" },
  WITHDRAWN: { label: "Withdrawn", color: "bg-gray-50 text-gray-600 border-gray-200" },
}

const STAGE_LABELS: Record<string, string> = {
  APPLIED: "Application Submitted",
  REVIEWED: "Under Review",
  INTERVIEW: "Interview Stage",
  OFFER: "Offer Received",
  HIRED: "Hired!",
}

export function ApplicationsClient({ applications }: ApplicationsClientProps) {
  const [activeTab, setActiveTab] = useState("ALL")

  const filteredApps = applications.filter((app) => {
    if (activeTab === "ALL") return true
    if (activeTab === "ACTIVE") return ["APPLIED", "VIEWED", "SHORTLISTED"].includes(app.status)
    if (activeTab === "INTERVIEW") return app.stage === "INTERVIEW" || app.stage === "OFFER"
    if (activeTab === "CLOSED") return ["REJECTED", "WITHDRAWN", "HIRED"].includes(app.status)
    return true
  })

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="bg-[#f4eee9] border border-[#e6d5c5]">
        <TabsTrigger value="ALL" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
          All ({applications.length})
        </TabsTrigger>
        <TabsTrigger value="ACTIVE" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
          Active
        </TabsTrigger>
        <TabsTrigger value="INTERVIEW" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
          Interview
        </TabsTrigger>
        <TabsTrigger value="CLOSED" className="data-[state=active]:bg-white data-[state=active]:text-[#8B5A2B]">
          Closed
        </TabsTrigger>
      </TabsList>

      <TabsContent value={activeTab} className="mt-4 min-h-[300px]">
        {filteredApps.length > 0 ? (
          <div className="space-y-3">
            {filteredApps.map((app) => {
              const job = app.jobs
              const statusInfo = STATUS_LABELS[app.status] ?? { label: app.status, color: "" }

              return (
                <div
                  key={app.id}
                  className="rounded-xl border border-[#e6d5c5] bg-white p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-[#382418] truncate">
                          {job?.title || "Job not found"}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${statusInfo.color}`}
                        >
                          {statusInfo.label}
                        </span>
                      </div>
                      {job?.company && (
                        <p className="text-sm text-[#8a6c57] mt-0.5">{job.company}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs text-[#8a6c57]">
                        {new Date(app.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    </div>
                  </div>

                  {/* Stage progress */}
                  <div className="mt-3">
                    <div className="flex items-center gap-1">
                      {Object.entries(STAGE_LABELS).map(([stage, label], idx) => {
                        const stages = Object.keys(STAGE_LABELS)
                        const currentIdx = stages.indexOf(app.stage || "APPLIED")
                        const isCompleted = idx <= currentIdx
                        const isCurrent = stage === (app.stage || "APPLIED")

                        return (
                          <div key={stage} className="flex items-center gap-1 flex-1">
                            <div
                              className={`h-1.5 flex-1 rounded-full transition-colors ${
                                isCompleted ? "bg-[#8B5A2B]" : "bg-[#e6d5c5]"
                              }`}
                            />
                            {isCurrent && (
                              <span className="absolute text-[10px] text-[#8B5A2B] font-medium whitespace-nowrap hidden sm:block">
                                {label}
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    <p className="text-xs text-[#8a6c57] mt-1">
                      Stage: <span className="font-medium text-[#382418]">{STAGE_LABELS[app.stage || "APPLIED"]}</span>
                    </p>
                  </div>

                  {app.cover_letter && (
                    <p className="mt-2 text-xs text-[#8a6c57] line-clamp-2 border-t border-[#f4eee9] pt-2">
                      {app.cover_letter}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl border border-[#e6d5c5] bg-white">
            <div className="h-14 w-14 bg-[#f4eee9] rounded-full flex items-center justify-center mb-4">
              <FolderOpen className="h-7 w-7 text-[#8a6c57]" />
            </div>
            <h3 className="text-base font-semibold text-[#382418] mb-1">No applications here</h3>
            <p className="text-sm text-[#8a6c57] max-w-xs mb-5">
              {activeTab === "ALL"
                ? "You haven't applied to any jobs yet. Start exploring opportunities!"
                : "No applications match this filter."}
            </p>
            <Button asChild className="bg-[#8B5A2B] hover:bg-[#7a4e25] text-white">
              <Link href="/dashboard/jobs">
                <Briefcase className="mr-2 h-4 w-4" />
                Browse Jobs
              </Link>
            </Button>
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}
