import Link from "next/link"
import { 
  Briefcase, 
  Users, 
  Eye, 
  Bookmark,
  ArrowUpRight,
  Plus
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CompanyDashboard() {
  // In a real app, fetch these from API
  const stats = [
    {
      title: "Active Jobs",
      value: "3",
      icon: <Briefcase className="h-4 w-4 text-muted-foreground" />,
      trend: "+1 this month"
    },
    {
      title: "Total Applications",
      value: "124",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      trend: "+14 this week"
    },
    {
      title: "Profile Views",
      value: "892",
      icon: <Eye className="h-4 w-4 text-muted-foreground" />,
      trend: "+24% from last month"
    },
    {
      title: "Saved Talents",
      value: "18",
      icon: <Bookmark className="h-4 w-4 text-muted-foreground" />,
      trend: "3 new"
    }
  ]

  const recentApplications = [
    { id: "1", name: "Somchai J.", job: "Senior Frontend Developer", date: "2 hours ago", status: "APPLIED" },
    { id: "2", name: "Wandee P.", job: "UX/UI Designer", date: "5 hours ago", status: "VIEWED" },
    { id: "3", name: "Napat K.", job: "Product Manager", date: "1 day ago", status: "SHORTLISTED" },
    { id: "4", name: "Siriporn T.", job: "Senior Frontend Developer", date: "1 day ago", status: "APPLIED" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Company Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your hiring pipeline and company profile.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/company/talent">
              <SearchIcon className="mr-2 h-4 w-4" />
              Search Talent
            </Link>
          </Button>
          <Button asChild>
            <Link href="/company/jobs/create">
              <Plus className="mr-2 h-4 w-4" />
              Post a Job
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>
              Latest candidates who applied to your active jobs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentApplications.map((app) => (
                <div key={app.id} className="flex items-center">
                  <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center mr-4">
                    {app.name.charAt(0)}
                  </div>
                  <div className="ml-4 space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{app.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Applied for {app.job}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{app.status}</p>
                    <p className="text-xs text-muted-foreground">{app.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Button asChild variant="outline" className="w-full">
                <Link href="/company/jobs">
                  View All Applications
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to manage your hiring process.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild variant="secondary" className="w-full justify-start h-auto p-4">
              <Link href="/company/profile">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Complete Company Profile</span>
                  <span className="text-xs text-muted-foreground font-normal">Add logo, cover and details to attract talent</span>
                </div>
              </Link>
            </Button>
            <Button asChild variant="secondary" className="w-full justify-start h-auto p-4">
              <Link href="/company/talent/saved">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Review Saved Talents</span>
                  <span className="text-xs text-muted-foreground font-normal">You have 3 new matching candidates</span>
                </div>
              </Link>
            </Button>
            <Button asChild variant="secondary" className="w-full justify-start h-auto p-4">
              <Link href="/company/jobs">
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">Manage Active Jobs</span>
                  <span className="text-xs text-muted-foreground font-normal">Update status or edit requirements</span>
                </div>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SearchIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}
