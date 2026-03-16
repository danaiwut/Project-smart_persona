import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { UserAISettings } from "@/components/settings/user-ai-settings"
import { ProfileSettings } from "@/components/settings/profile-settings"
import { UserPreferencesComponent } from "@/components/settings/user-preferences"

export default async function SettingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: aiSettings } = await supabase.from("ai_settings").select("*").eq("user_id", user.id).single()

  const { data: userPreferences } = await supabase.from("user_preferences").select("*").eq("user_id", user.id).single()

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Settings</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Manage your account and preferences</p>
        </div>
        <ProfileSettings profile={profile} userId={user.id} />
        <UserPreferencesComponent preferences={userPreferences} userId={user.id} />
      </div>
    </DashboardShell>
  )
}
