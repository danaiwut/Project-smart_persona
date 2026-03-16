import type React from "react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { LayoutDashboard, Briefcase, Users, Search, Settings, FileText, Sparkles, LogOut } from "lucide-react"

const navItems = [
  { href: "/company", label: "Dashboard", icon: LayoutDashboard },
  { href: "/company/jobs", label: "Jobs", icon: Briefcase },
  { href: "/company/talent", label: "Search Talent", icon: Search },
  { href: "/company/talent/saved", label: "Saved Talent", icon: Users },
  { href: "/company/profile", label: "Company Profile", icon: FileText },
  { href: "/company/settings", label: "Settings", icon: Settings },
]

export default async function CompanyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).single()

  if (profile?.role !== "company" && profile?.role !== "admin") {
    redirect("/dashboard")
  }

  const { data: company } = await supabase.from("companies").select("name, is_verified").eq("user_id", user.id).single()

  return (
    <div className="flex min-h-screen bg-[#faf8f5]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#e6d5c5] bg-white hidden md:flex flex-col">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-[#e6d5c5]">
          <Link href="/company" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5A2B]">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#382418] leading-tight">Smart Persona</p>
              <p className="text-[10px] text-[#8a6c57] leading-tight">For Business</p>
            </div>
          </Link>
        </div>

        {company && (
          <div className="mx-3 mt-3 px-3 py-2.5 rounded-lg bg-[#f4eee9] border border-[#e6d5c5]">
            <p className="text-xs font-semibold text-[#382418] truncate">{company.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`inline-block h-1.5 w-1.5 rounded-full ${company.is_verified ? "bg-green-500" : "bg-amber-400"}`} />
              <p className="text-[10px] text-[#8a6c57]">{company.is_verified ? "Verified" : "Pending verification"}</p>
            </div>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6b5042] hover:bg-[#f4eee9] hover:text-[#382418] transition-all"
            >
              <item.icon className="h-4 w-4 text-[#8a6c57] shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-[#e6d5c5] p-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#8a6c57] hover:bg-[#f4eee9] hover:text-[#382418] transition-all"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Switch to Talent Mode
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
