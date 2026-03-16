import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { ProfileView } from "@/components/profile/profile-view"
import { ProfileStats } from "@/components/profile/profile-stats"

export default async function ProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: personas } = await supabase.from("personas").select("*").eq("user_id", user.id)

  const { data: posts } = await supabase
    .from("community_posts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Profile</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Your public profile information</p>
        </div>
        <ProfileView profile={profile} userId={user.id} />
      </div>
    </DashboardShell>
  )
}
