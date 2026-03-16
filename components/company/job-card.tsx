"use client"

import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { th } from "date-fns/locale"
import { MapPin, Briefcase, Building, Clock, ChevronRight } from "lucide-react"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface JobCardProps {
  job: any // In a real app, use the proper Job type
  showStatus?: boolean
}

export function JobCard({ job, showStatus = true }: JobCardProps) {
  const isNew = new Date().getTime() - new Date(job.createdAt || new Date()).getTime() < 7 * 24 * 60 * 60 * 1000

  return (
    <Card className="flex flex-col h-full hover:border-primary/50 transition-colors">
      <CardContent className="flex-1 p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center border overflow-hidden">
              {job.company?.logo ? (
                <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
              ) : (
                <Building className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            <div>
              <h3 className="font-bold line-clamp-1">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{job.company?.name || "Unknown Company"}</p>
            </div>
          </div>
          
          {showStatus && job.isActive === false && (
            <Badge variant="secondary">Closed</Badge>
          )}
          {showStatus && job.isActive !== false && isNew && (
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900 dark:text-blue-100">
              New
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            <span className="line-clamp-1">{job.location || job.company?.location || "Remote"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" />
            <span className="line-clamp-1">{job.jobType || "Full-time"}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-2 mt-1">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {job.createdAt 
                ? formatDistanceToNow(new Date(job.createdAt), { addSuffix: true, locale: th }) 
                : "Recently"}
            </span>
          </div>
        </div>

        <p className="text-sm line-clamp-3 mb-4">
          {job.description}
        </p>

        {job.skills && job.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {job.skills.slice(0, 3).map((skill: string) => (
              <Badge key={skill} variant="outline" className="text-xs font-normal">
                {skill}
              </Badge>
            ))}
            {job.skills.length > 3 && (
              <Badge variant="outline" className="text-xs font-normal">
                +{job.skills.length - 3}
              </Badge>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0 border-t flex justify-between items-center mt-auto">
        <div className="text-sm font-medium">
          {job.salary_min && job.salary_max ? (
            <span>฿{job.salary_min.toLocaleString()} - ฿{job.salary_max.toLocaleString()}</span>
          ) : (
            <span className="text-muted-foreground">Salary not specified</span>
          )}
        </div>
        <Button asChild size="sm" variant="ghost">
          <Link href={`/jobs/${job.id}`}>
            View Details
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
