import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { JobsList } from "@/components/jobs/jobs-list"
import { AdSpace } from "@/components/ads/ad-space"

export default async function JobsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: personas } = await supabase.from("personas").select("*").eq("user_id", user.id).eq("is_active", true)

  const { data: jobs } = await supabase
    .from("jobs")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })

  const { data: jobMatches } = await supabase.from("job_matches").select("*, jobs(*)").eq("user_id", user.id)

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Find Jobs</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Discover opportunities matching your profile</p>
        </div>
        <AdSpace placement="banner" />
        <JobsList jobs={jobs || []} personas={personas || []} jobMatches={jobMatches || []} userId={user.id} />
      </div>
    </DashboardShell>
  )
}
