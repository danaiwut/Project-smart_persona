import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { ApplicationsClient } from "@/components/applications/applications-client"

export default async function ApplicationsPage() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) redirect("/auth/login")

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()
  const { data: applications } = await supabase
    .from("job_applications")
    .select("*, jobs(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Job Applications</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Track your application status and updates from companies</p>
        </div>
        <ApplicationsClient applications={applications || []} />
      </div>
    </DashboardShell>
  )
}
