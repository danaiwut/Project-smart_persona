import { redirect } from 'next/navigation'
import { createClient } from "@/lib/supabase/server"
import { DashboardShell } from "@/components/layout/dashboard-shell"
import { PersonaForm } from "@/components/personas/persona-form"
import { PersonaVisibilitySettings } from "@/components/personas/persona-visibility-settings"

export default async function EditPersonaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

  const { data: persona } = await supabase
    .from("personas")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle()

  if (!persona) {
    redirect("/dashboard/personas")
  }

  const isPublic = persona.visibility === "published" || persona.is_public === true

  return (
    <DashboardShell user={user} profile={profile}>
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#382418]">Edit Resume</h1>
          <p className="text-[#8a6c57] text-sm mt-1">Update your professional resume</p>
        </div>
        <PersonaVisibilitySettings personaId={persona.id} isPublic={isPublic} />
        <PersonaForm userId={user.id} persona={persona} />
      </div>
    </DashboardShell>
  )
}
