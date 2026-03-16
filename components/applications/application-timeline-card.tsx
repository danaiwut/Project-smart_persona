"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Users, 
  Briefcase, 
  MoreVertical,
  Building,
  Calendar,
  FileText
} from "lucide-react"

import { JobApplication, ApplicationStatus, HiringStage } from "@/types"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useWithdrawApplication } from "@/hooks/use-applications"

interface ApplicationTimelineCardProps {
  application: any // Using any here to accommodate nested relations from Prisma
}

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  APPLIED: { label: "สมัครแล้ว", color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300", icon: Clock },
  VIEWED: { label: "กำลังพิจารณา", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300", icon: Eye },
  SHORTLISTED: { label: "ผ่านเข้ารอบ", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300", icon: Users },
  INTERVIEW: { label: "สัมภาษณ์", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300", icon: Calendar },
  OFFER: { label: "ยื่นข้อเสนอ", color: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300", icon: Briefcase },
  HIRED: { label: "รับเข้าทำงาน", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300", icon: CheckCircle2 },
  REJECTED: { label: "ไม่ผ่าน", color: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300", icon: XCircle },
  WITHDRAWN: { label: "ยกเลิกแล้ว", color: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400", icon: XCircle },
}

const getStageProgress = (stage: string) => {
  const stages = ["APPLIED", "REVIEWED", "INTERVIEW", "OFFER", "HIRED"]
  const index = stages.indexOf(stage)
  return index === -1 ? 0 : Math.max(10, (index / (stages.length - 1)) * 100)
}

export function ApplicationTimelineCard({ application }: ApplicationTimelineCardProps) {
  const { job, persona, status, stage, createdAt, updatedAt } = application
  const withdrawMutation = useWithdrawApplication()
  
  const config = statusConfig[status] || statusConfig.APPLIED
  const StatusIcon = config.icon
  
  const progress = getStageProgress(stage)
  const isTerminal = ["REJECTED", "WITHDRAWN", "HIRED"].includes(status)
  const canWithdraw = ["APPLIED", "VIEWED"].includes(status)

  const handleWithdraw = () => {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการยกเลิกการสมัครงานนี้?")) {
      withdrawMutation.mutate({ id: application.id })
    }
  }

  return (
    <Card className={`overflow-hidden transition-colors ${status === 'WITHDRAWN' ? 'opacity-70' : ''}`}>
      <div className="flex flex-col sm:flex-row">
        {/* Company Info Sidebar */}
        <div className="bg-muted/30 p-6 flex flex-col items-center justify-center sm:w-48 sm:border-r border-b sm:border-b-0">
          <div className="w-16 h-16 rounded-md bg-background border shadow-sm flex items-center justify-center mb-3 overflow-hidden">
            {job.company.logo ? (
              <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
            ) : (
              <Building className="h-8 w-8 text-muted-foreground opacity-50" />
            )}
          </div>
          <p className="font-medium text-center text-sm mb-1">{job.company.name}</p>
          <p className="text-xs text-muted-foreground text-center line-clamp-1">{job.company.location || "Remote"}</p>
        </div>

        {/* Application Details */}
        <div className="flex-1 flex flex-col">
          <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle className="text-lg font-bold mb-1">
                <Link href={`/jobs/${job.id}`} className="hover:underline hover:text-primary">
                  {job.title}
                </Link>
              </CardTitle>
              <div className="flex items-center text-sm text-muted-foreground gap-4">
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>สมัครเมื่อ {new Date(createdAt).toLocaleDateString('th-TH')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  <span>ใช้ Persona: {persona.name}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="outline" className={`border-0 ${config.color} flex items-center gap-1.5 px-2.5 py-1`}>
                <StatusIcon className="h-3.5 w-3.5" />
                {config.label}
              </Badge>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/applications/${application.id}`}>
                      ดูรายละเอียด
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/jobs/${job.id}`}>
                      ดูประกาศงาน
                    </Link>
                  </DropdownMenuItem>
                  {canWithdraw && (
                    <DropdownMenuItem 
                      className="text-destructive focus:text-destructive"
                      onClick={handleWithdraw}
                      disabled={withdrawMutation.isPending}
                    >
                      ยกเลิกการสมัคร
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>

          <CardContent className="flex-1 py-4">
            {!isTerminal && (
              <div className="space-y-3 mt-2">
                <div className="flex justify-between text-xs text-muted-foreground font-medium">
                  <span className={stage === "APPLIED" ? "text-primary" : ""}>สมัคร</span>
                  <span className={stage === "REVIEWED" ? "text-primary" : ""}>พิจารณา</span>
                  <span className={stage === "INTERVIEW" ? "text-primary" : ""}>สัมภาษณ์</span>
                  <span className={stage === "OFFER" ? "text-primary" : ""}>ข้อเสนอ</span>
                  <span className={stage === "HIRED" ? "text-primary" : ""}>รับเข้าทำงาน</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground text-right">
                  อัปเดตล่าสุด: {new Date(updatedAt).toLocaleDateString('th-TH')}
                </p>
              </div>
            )}
            
            {status === "REJECTED" && (
              <div className="bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-400 p-3 rounded-md text-sm mt-2 border border-red-100 dark:border-red-900/30">
                น่าเสียดายที่คุณไม่ผ่านการพิจารณาสำหรับตำแหน่งนี้ ขอให้โชคดีกับการสมัครงานครั้งต่อไป!
              </div>
            )}
            
            {status === "WITHDRAWN" && (
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded-md text-sm text-muted-foreground mt-2 border">
                คุณได้ยกเลิกการสมัครงานนี้แล้ว
              </div>
            )}
          </CardContent>

          <CardFooter className="pt-0 pb-4 px-6 flex justify-end gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/dashboard/applications/${application.id}`}>
                ประวัติสถานะ
              </Link>
            </Button>
            {status === "OFFER" && (
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                ดูข้อเสนอ
              </Button>
            )}
          </CardFooter>
        </div>
      </div>
    </Card>
  )
}
