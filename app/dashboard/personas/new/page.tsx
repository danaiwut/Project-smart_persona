import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { PersonaForm } from "@/components/personas/persona-form"

export default async function NewPersonaPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Create Resume</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Define your professional resume</p>
        </div>
        <PersonaForm userId={user.id} />
      </div>
    </DashboardShell>
  )
}
