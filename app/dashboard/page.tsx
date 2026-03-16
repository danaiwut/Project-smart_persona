import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { ActivePersonas } from "@/components/dashboard/active-personas"
import { AdSpace } from "@/components/ads/ad-space"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch user stats
  const { data: personas } = await supabase.from("personas").select("*").eq("user_id", user.id)

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Dashboard</h1>
          <p className="text-sm text-[#8a6c57] mt-1">Welcome back, {profile?.full_name || user.email}</p>
        </div>
        <AdSpace placement="banner" />
        <StatsCards personasCount={personas?.length || 0} />
        <ActivePersonas personas={personas || []} />
      </div>
    </DashboardShell>
  )
}
