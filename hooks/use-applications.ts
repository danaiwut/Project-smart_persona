"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { JobApplication } from "@/types"

export function useMyApplications(userId: string, filter: string = "ALL") {
  return useQuery({
    queryKey: ["applications", userId, filter],
    queryFn: async () => {
      const res = await fetch(`/api/applications?userId=${userId}&status=${filter}`)
      if (!res.ok) throw new Error("Failed to fetch applications")
      return res.json()
    },
    enabled: !!userId,
  })
}

export function useApplicationDetail(id: string) {
  return useQuery({
    queryKey: ["application", id],
    queryFn: async () => {
      const res = await fetch(`/api/applications/${id}`)
      if (!res.ok) throw new Error("Failed to fetch application detail")
      return res.json()
    },
    enabled: !!id,
  })
}

export function useApplyToJob() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: { 
      jobId: string; 
      userId: string; 
      personaId: string;
      resumeUrl?: string;
      coverLetter?: string;
    }) => {
      const res = await fetch(`/api/jobs/${data.jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: data.userId,
          personaId: data.personaId,
          resumeUrl: data.resumeUrl,
          coverLetter: data.coverLetter
        }),
      })
      
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to apply")
      }
      
      return res.json()
    },
    onSuccess: (_, variables) => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["applications", variables.userId] })
      queryClient.invalidateQueries({ queryKey: ["job", variables.jobId] })
    },
  })
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "WITHDRAWN" }),
      })
      
      if (!res.ok) throw new Error("Failed to withdraw application")
      return res.json()
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["application", data.id] })
      if (data.userId) {
        queryClient.invalidateQueries({ queryKey: ["applications", data.userId] })
      }
    },
  })
}
