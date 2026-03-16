import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { LandingPage } from "@/components/landing-page"

export default async function HomePage() {
  let user = null
  let profile = null

  try {
    const supabase = await createClient()
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser()
    user = authUser

    if (user) {
      const { data: profileData } = await supabase.from("profiles").select("role").eq("id", user.id).single()
      profile = profileData

      if (profile?.role === "admin") {
        redirect("/admin")
      } else {
        redirect("/dashboard")
      }
    }
  } catch (error) {
    console.log("Supabase not configured, showing landing page")
  }

  return <LandingPage />
}
