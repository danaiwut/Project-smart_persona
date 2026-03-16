"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  UserIcon,
  Shield,
  Bell,
  Sparkles,
  Menu,
  X,
  ChevronRight,
  Wand2,
} from "lucide-react"
import { useState } from "react"
import type { User } from "@supabase/supabase-js"

interface DashboardShellProps {
  user: User
  profile: any
  children: React.ReactNode
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/personas", label: "Resumes", icon: FileText },
  { href: "/dashboard/resume-builder", label: "Resume Builder", icon: Wand2 },
  { href: "/dashboard/jobs", label: "Find Jobs", icon: Briefcase },
  { href: "/community", label: "Community", icon: Users },
  { href: "/dashboard/chat", label: "Chat", icon: MessageSquare },
]

export function DashboardShell({ user, profile, children }: DashboardShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isAdmin = profile?.role === "admin"

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const displayName = profile?.full_name || user.email?.split("@")[0] || "User"
  const initials = displayName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)

  return (
    <div className="flex min-h-screen bg-[#faf8f5]">
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-white border-r border-[#e6d5c5] shadow-sm transition-transform duration-200 md:relative md:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e6d5c5]">
          <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5A2B]">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold text-[#382418]">Smart Persona</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "bg-[#8B5A2B]/10 text-[#8B5A2B] font-semibold"
                    : "text-[#6b5042] hover:bg-[#f4eee9] hover:text-[#382418]",
                )}
              >
                <item.icon className={cn("h-4 w-4 shrink-0", active ? "text-[#8B5A2B]" : "text-[#8a6c57]")} />
                <span>{item.label}</span>
                {active && <ChevronRight className="ml-auto h-3.5 w-3.5 text-[#8B5A2B]" />}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-[#e6d5c5] p-3 space-y-1">
          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6b5042] hover:bg-[#f4eee9] hover:text-[#382418] transition-all"
            >
              <Shield className="h-4 w-4 text-[#8a6c57]" />
              Admin Panel
            </Link>
          )}
          <Link
            href="/dashboard/settings"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              isActive("/dashboard/settings")
                ? "bg-[#8B5A2B]/10 text-[#8B5A2B] font-semibold"
                : "text-[#6b5042] hover:bg-[#f4eee9] hover:text-[#382418]",
            )}
          >
            <Settings className="h-4 w-4 text-[#8a6c57]" />
            Settings
          </Link>

          {/* User */}
          <div className="mt-2 pt-2 border-t border-[#e6d5c5]">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-[#f4eee9] transition-all">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5A2B] text-white text-xs font-bold shrink-0">
                    {initials}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-[#382418] truncate">{displayName}</p>
                    <p className="text-xs text-[#8a6c57] truncate">{user.email}</p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="right" className="w-52">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">
                    <UserIcon className="mr-2 h-4 w-4" />
                    View Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e6d5c5] bg-white/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-white/60 md:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            {/* Breadcrumb */}
            <div className="hidden md:block">
              <p className="text-sm text-[#8a6c57]">
                {navItems.find((n) => isActive(n.href, n.exact))?.label || "Dashboard"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-[#8a6c57]" asChild>
              <Link href="/dashboard/notifications">
                <Bell className="h-4 w-4" />
              </Link>
            </Button>
            {isAdmin && (
              <Button variant="outline" size="sm" className="hidden sm:flex border-[#e6d5c5] text-[#8B5A2B] hover:bg-[#f4eee9]" asChild>
                <Link href="/admin">
                  <Shield className="mr-1.5 h-3.5 w-3.5" />
                  Admin
                </Link>
              </Button>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5A2B] text-white text-xs font-bold">
                    {initials}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>
                  <div>
                    <p className="font-medium">{displayName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile"><UserIcon className="mr-2 h-4 w-4" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings"><Settings className="mr-2 h-4 w-4" />Settings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
