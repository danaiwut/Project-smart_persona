"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { CheckCircle2, ChevronRight, FileText, Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useApplyToJob } from "@/hooks/use-applications"

interface ApplyModalProps {
  jobId: string
  jobTitle: string
  companyName: string
  userId: string // Would normally come from auth
}

export function ApplyModal({ jobId, jobTitle, companyName, userId }: ApplyModalProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("")
  const [coverLetter, setCoverLetter] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const applyMutation = useApplyToJob()

  // Mock fetching user's personas
  const { data: personas, isLoading: loadingPersonas } = useQuery({
    queryKey: ["personas", userId],
    queryFn: async () => {
      // In real app, fetch from actual endpoint
      return [
        { id: "p1", name: "Frontend Developer", matchScore: 0.95 },
        { id: "p2", name: "UI/UX Designer", matchScore: 0.65 },
        { id: "p3", name: "Project Manager", matchScore: 0.40 },
      ]
    },
    enabled: open
  })

  // Mock application status check
  const { data: appStatus } = useQuery({
    queryKey: ["applicationStatus", jobId, userId],
    queryFn: async () => {
      // In real app, check if already applied
      return { hasApplied: false }
    },
    enabled: open
  })

  const handleGenerateCoverLetter = () => {
    setIsGenerating(true)
    // Mock API call for AI generation
    setTimeout(() => {
      setCoverLetter(`เรียน ทีมสรรหาบุคลากรของ ${companyName},

ผมมีความสนใจอย่างยิ่งในตำแหน่ง ${jobTitle} ที่เปิดรับสมัคร จากประสบการณ์การทำงานที่ผ่านมา ผมเชื่อมั่นว่าทักษะและความสามารถของผมจะสามารถสร้างประโยชน์ให้กับองค์กรของคุณได้อย่างแน่นอน

ขอบคุณที่พิจารณาใบสมัครของผมครับ`)
      setIsGenerating(false)
    }, 1500)
  }

  const handleSubmit = () => {
    applyMutation.mutate({
      jobId,
      userId,
      personaId: selectedPersonaId,
      coverLetter
    }, {
      onSuccess: () => {
        setStep(4) // Success step
      }
    })
  }

  const resetAndClose = () => {
    setOpen(false)
    setTimeout(() => {
      setStep(1)
      setSelectedPersonaId("")
      setCoverLetter("")
    }, 300)
  }

  if (appStatus?.hasApplied) {
    return (
      <Button variant="secondary" disabled className="w-full sm:w-auto">
        คุณสมัครงานนี้แล้ว
      </Button>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full sm:w-auto">สมัครงานนี้</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        {step === 1 && (
          <>
            <DialogHeader>
              <DialogTitle>เลือก Persona ที่จะใช้สมัครงาน</DialogTitle>
              <DialogDescription>
                ระบบวิเคราะห์ความเข้ากันได้ (Match Score) ของ Persona กับตำแหน่งงานนี้
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-3 py-4">
              {loadingPersonas ? (
                <div className="flex justify-center p-4"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : personas?.map((persona) => (
                <div 
                  key={persona.id}
                  className={`relative p-4 border rounded-lg cursor-pointer transition-all ${selectedPersonaId === persona.id ? 'border-primary ring-1 ring-primary bg-primary/5' : 'hover:border-primary/50'}`}
                  onClick={() => setSelectedPersonaId(persona.id)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">{persona.name}</h4>
                    {selectedPersonaId === persona.id && <CheckCircle2 className="h-5 w-5 text-primary" />}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${persona.matchScore > 0.8 ? 'bg-green-500' : persona.matchScore > 0.5 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${persona.matchScore * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium">{Math.round(persona.matchScore * 100)}% Match</span>
                  </div>
                  
                  {persona.matchScore > 0.8 && (
                    <Badge variant="outline" className="mt-2 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-0">
                      <Sparkles className="mr-1 h-3 w-3" /> แนะนำ
                    </Badge>
                  )}
                </div>
              ))}
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>ยกเลิก</Button>
              <Button onClick={() => setStep(2)} disabled={!selectedPersonaId}>
                ถัดไป <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 2 && (
          <>
            <DialogHeader>
              <DialogTitle>จดหมายแนะนำตัว (Cover Letter)</DialogTitle>
              <DialogDescription>
                เพิ่มจดหมายแนะนำตัวเพื่อให้นายจ้างรู้จักคุณมากขึ้น (ไม่บังคับ)
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-4 space-y-4">
              <div className="flex justify-end">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleGenerateCoverLetter}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4 text-primary" />
                  )}
                  สร้างด้วย AI
                </Button>
              </div>
              <Textarea 
                placeholder="เขียนจดหมายแนะนำตัวของคุณที่นี่..." 
                className="min-h-[200px]"
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>
            
            <DialogFooter className="flex justify-between sm:justify-between w-full">
              <Button variant="ghost" onClick={() => setStep(1)}>ย้อนกลับ</Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>ยกเลิก</Button>
                <Button onClick={() => setStep(3)}>
                  ตรวจสอบข้อมูล <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </DialogFooter>
          </>
        )}

        {step === 3 && (
          <>
            <DialogHeader>
              <DialogTitle>ตรวจสอบก่อนส่ง</DialogTitle>
              <DialogDescription>
                ตรวจสอบข้อมูลการสมัครงานของคุณ
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-4 space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="text-sm font-medium text-muted-foreground mb-1">ตำแหน่ง</h4>
                <p className="font-semibold">{jobTitle}</p>
                <p className="text-sm">{companyName}</p>
              </div>
              
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">ข้อมูลที่คุณใช้</h4>
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Persona: {personas?.find(p => p.id === selectedPersonaId)?.name}</span>
                </div>
                {coverLetter && (
                  <div className="mt-3">
                    <span className="text-xs font-medium text-muted-foreground">มีจดหมายแนะนำตัวแนบไปด้วย</span>
                  </div>
                )}
              </div>
              
              {applyMutation.isError && (
                <div className="p-3 bg-red-50 text-red-600 rounded-md text-sm">
                  {applyMutation.error.message || "เกิดข้อผิดพลาดในการส่งใบสมัคร"}
                </div>
              )}
            </div>
            
            <DialogFooter className="flex justify-between sm:justify-between w-full">
              <Button variant="ghost" onClick={() => setStep(2)}>ย้อนกลับ</Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>ยกเลิก</Button>
                <Button 
                  onClick={handleSubmit}
                  disabled={applyMutation.isPending}
                >
                  {applyMutation.isPending ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> กำลังส่ง...</>
                  ) : (
                    "ยืนยันการสมัคร"
                  )}
                </Button>
              </div>
            </DialogFooter>
          </>
        )}

        {step === 4 && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold">ส่งใบสมัครสำเร็จ!</h2>
            <p className="text-muted-foreground max-w-sm">
              เราได้ส่งใบสมัครของคุณไปยัง {companyName} เรียบร้อยแล้ว 
              คุณสามารถติดตามสถานะการสมัครได้ที่หน้า "ใบสมัครของฉัน"
            </p>
            <Button onClick={resetAndClose} className="mt-4">
              เสร็จสิ้น
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
