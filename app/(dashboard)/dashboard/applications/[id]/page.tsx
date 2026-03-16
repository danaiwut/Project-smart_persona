"use client"

import { useState } from "react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { 
  ArrowLeft, 
  MapPin, 
  Building, 
  Briefcase, 
  Clock, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Calendar,
  AlertTriangle,
  Loader2
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useApplicationDetail, useWithdrawApplication } from "@/hooks/use-applications"

// Mock status timeline for demonstration
const mockTimeline = [
  { id: 1, status: "APPLIED", date: "2024-03-01T10:00:00Z", message: "คุณส่งใบสมัครและระบบได้รับข้อมูลแล้ว" },
  { id: 2, status: "VIEWED", date: "2024-03-02T14:30:00Z", message: "บริษัทเปิดดูโปรไฟล์ของคุณแล้ว" },
  { id: 3, status: "SHORTLISTED", date: "2024-03-05T09:15:00Z", message: "คุณผ่านการคัดเลือกรอบแรก บริษัทสนใจโปรไฟล์ของคุณ" },
]

export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
  const { data: application, isLoading } = useApplicationDetail(params.id)
  const withdrawMutation = useWithdrawApplication()

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin mb-4" />
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center text-muted-foreground">
        <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">ไม่พบข้อมูลใบสมัคร</h2>
        <p className="mb-6">ใบสมัครนี้อาจถูกลบหรือคุณไม่มีสิทธิ์เข้าถึง</p>
        <Button asChild>
          <Link href="/dashboard/applications">
            กลับไปหน้าใบสมัครทั้งหมด
          </Link>
        </Button>
      </div>
    )
  }

  const { job, persona, status } = application
  const canWithdraw = ["APPLIED", "VIEWED"].includes(status)

  const handleWithdraw = () => {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการยกเลิกการสมัครงานนี้? การกระทำนี้ไม่สามารถย้อนกลับได้")) {
      withdrawMutation.mutate({ id: application.id })
    }
  }

  return (
    <div className="container max-w-4xl mx-auto py-8 px-4 md:px-6">
      <Button variant="ghost" className="mb-6 pl-0" asChild>
        <Link href="/dashboard/applications">
          <ArrowLeft className="mr-2 h-4 w-4" /> กลับไปหน้าใบสมัครทั้งหมด
        </Link>
      </Button>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                  <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="flex items-center text-foreground font-medium">
                      <Building className="mr-1.5 h-4 w-4 text-muted-foreground" />
                      {job.company.name}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="mr-1.5 h-4 w-4" />
                      {job.company.location || "ไม่ระบุ"}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="mr-1.5 h-4 w-4" />
                      {job.jobType || "Full-time"}
                    </span>
                  </CardDescription>
                </div>
                {job.company.logo && (
                  <div className="w-16 h-16 rounded-md border hidden sm:block bg-white overflow-hidden">
                    <img src={job.company.logo} alt={job.company.name} className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0 border-t mt-4 flex items-center justify-between">
              <div className="pt-4 flex gap-4">
                <Button variant="outline" asChild>
                  <Link href={`/jobs/${job.id}`}>ดูประกาศงาน</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/company/${job.company.id}`}>โปรไฟล์บริษัท</Link>
                </Button>
              </div>
              {canWithdraw && (
                <div className="pt-4">
                  <Button 
                    variant="destructive" 
                    onClick={handleWithdraw}
                    disabled={withdrawMutation.isPending}
                  >
                    {withdrawMutation.isPending ? "กำลังยกเลิก..." : "ยกเลิกการสมัคร"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ประวัติสถานะ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-8 space-y-8 before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {/* For real app, use history from DB. Here we use mock data based on current status */}
                {mockTimeline.map((item, index) => {
                  const isLast = index === mockTimeline.length - 1
                  
                  return (
                    <div key={item.id} className="relative flex items-start gap-4">
                      <div className={`absolute -left-10 mt-1.5 h-4 w-4 rounded-full border-2 bg-background ${isLast ? 'border-primary ring-4 ring-primary/20' : 'border-muted-foreground'}`} />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-sm font-medium ${isLast ? 'text-primary' : ''}`}>
                            {item.status === "APPLIED" ? "สมัครงานเรียบร้อย" :
                             item.status === "VIEWED" ? "บริษัทเปิดดูโปรไฟล์แล้ว" :
                             item.status === "SHORTLISTED" ? "ผ่านการคัดเลือกรอบแรก" : item.status}
                          </h4>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.date).toLocaleDateString('th-TH')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {item.message}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ข้อมูลที่ใช้สมัคร</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2">Persona ที่ใช้</p>
                <div className="flex items-center gap-3 p-3 border rounded-md bg-muted/30">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {persona.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{persona.name}</p>
                    <Link href={`/dashboard/personas/${persona.id}`} className="text-xs text-primary hover:underline">
                      ดูโปรไฟล์
                    </Link>
                  </div>
                </div>
              </div>

              {application.resumeUrl && (
                <div>
                  <p className="text-sm font-medium mb-2">เรซูเม่ที่แนบ</p>
                  <Button variant="outline" className="w-full justify-start text-left font-normal" asChild>
                    <a href={application.resumeUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
                      resume.pdf
                    </a>
                  </Button>
                </div>
              )}

              {application.coverLetter && (
                <div>
                  <p className="text-sm font-medium mb-2">จดหมายแนะนำตัว</p>
                  <div className="text-sm text-muted-foreground p-3 border rounded-md bg-muted/10 line-clamp-4">
                    {application.coverLetter}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">บันทึกส่วนตัว</CardTitle>
              <CardDescription>
                จดบันทึกเกี่ยวกับการสมัครงานนี้ (คุณเห็นคนเดียว)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {application.note ? (
                <div className="text-sm p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-md">
                  {application.note}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground text-center p-4 border border-dashed rounded-md">
                  ยังไม่มีบันทึกสำหรับงานนี้
                </div>
              )}
              <Button variant="outline" size="sm" className="w-full mt-4">
                {application.note ? "แก้ไขบันทึก" : "เพิ่มบันทึก"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
