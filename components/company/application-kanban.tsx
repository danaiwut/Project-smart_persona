"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { MoreHorizontal, Download, Mail, Eye, Trash2, UserX, ExternalLink } from "lucide-react"

import { ApplicationStatus, JobApplication } from "@/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

// Simple mock for drag and drop to avoid dependency on dnd-kit for now
// In a real app with dnd-kit, you would wrap this in SortableContext

const STAGES = [
  { id: "APPLIED", title: "New Applicants" },
  { id: "REVIEWED", title: "Reviewed" },
  { id: "INTERVIEW", title: "Interviewing" },
  { id: "OFFER", title: "Offered" },
  { id: "HIRED", title: "Hired" },
]

export function ApplicationKanban({ applications, jobId }: { applications: any[], jobId: string }) {
  const queryClient = useQueryClient()
  const [localApps, setLocalApps] = useState(applications)

  const updateStage = useMutation({
    mutationFn: async ({ id, stage }: { id: string, stage: string }) => {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage })
      })
      if (!res.ok) throw new Error("Failed to update")
      return res.json()
    },
    onMutate: async ({ id, stage }) => {
      // Optimistic update
      setLocalApps(prev => prev.map(app => 
        app.id === id ? { ...app, stage } : app
      ))
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobApplications", jobId] })
    }
  })

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: ApplicationStatus }) => {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      })
      if (!res.ok) throw new Error("Failed to update")
      return res.json()
    },
    onMutate: async ({ id, status }) => {
      // Optimistic update
      setLocalApps(prev => prev.map(app => 
        app.id === id ? { ...app, status } : app
      ))
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobApplications", jobId] })
    }
  })

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-250px)]">
      {STAGES.map((stage) => {
        const stageApps = localApps.filter(app => app.stage === stage.id && app.status !== "REJECTED" && app.status !== "WITHDRAWN")
        
        return (
          <div key={stage.id} className="min-w-[300px] w-[300px] flex flex-col bg-muted/30 rounded-lg border">
            <div className="p-3 border-b flex justify-between items-center font-medium">
              <h3>{stage.title}</h3>
              <Badge variant="secondary">{stageApps.length}</Badge>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {stageApps.map((app) => (
                <div key={app.id} className="bg-background border rounded-lg p-3 shadow-sm hover:border-primary/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                        {app.persona?.name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm leading-none">{app.persona?.name || "Unknown Candidate"}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          Applied {new Date(app.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled={!app.resumeUrl}>
                          <Download className="mr-2 h-4 w-4" /> Download Resume
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" /> Send Message
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <div className="p-2">
                          <p className="text-xs font-medium text-muted-foreground mb-1">Move to stage</p>
                          <div className="grid grid-cols-1 gap-1">
                            {STAGES.filter(s => s.id !== app.stage).map(s => (
                              <Button 
                                key={s.id} 
                                variant="ghost" 
                                size="sm" 
                                className="justify-start h-7 px-2 text-xs"
                                onClick={() => updateStage.mutate({ id: app.id, stage: s.id })}
                              >
                                {s.title}
                              </Button>
                            ))}
                          </div>
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950"
                          onClick={() => updateStatus.mutate({ id: app.id, status: "REJECTED" })}
                        >
                          <UserX className="mr-2 h-4 w-4" /> Reject Candidate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {app.matchScore !== undefined && (
                    <div className="mt-3 mb-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Match Score</span>
                        <span className="font-medium text-green-600 dark:text-green-400">{Math.round(app.matchScore * 100)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full" 
                          style={{ width: `${Math.round(app.matchScore * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {stageApps.length === 0 && (
                <div className="h-24 border-2 border-dashed border-muted rounded-lg flex items-center justify-center text-sm text-muted-foreground">
                  No candidates
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
