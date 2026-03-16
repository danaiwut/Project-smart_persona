"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useNotifications, useMarkAllRead } from "@/hooks/use-notifications"
import { NotificationItem } from "@/components/notifications/notification-item"
import { Button } from "@/components/ui/button"
import { Loader2, Check, Bell } from "lucide-react"

import { Notification } from "@/types"

export default function NotificationsPage() {
  const userId = "temp-user-id" // In a real app, this comes from auth context
  const { data, isLoading } = useNotifications(userId)
  const { mutate: markAllRead, isPending: isMarkingAll } = useMarkAllRead()
  const [activeTab, setActiveTab] = useState("all")

  const notifications: Notification[] = data || []
  
  const filteredNotifications = notifications.filter((n: Notification) => {
    if (activeTab === "unread") return !n.isRead
    if (activeTab === "jobs") return ["JOB_MATCH", "JOB_OFFER", "RESUME_DOWNLOADED"].includes(n.type)
    if (activeTab === "social") return ["NEW_FOLLOWER", "POST_LIKED", "POST_COMMENTED"].includes(n.type)
    if (activeTab === "system") return n.type === "SYSTEM"
    return true
  })

  return (
    <div className="container max-w-4xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">การแจ้งเตือน</h1>
          <p className="text-muted-foreground mt-1">
            อัปเดตกิจกรรมที่เกี่ยวข้องกับคุณ
          </p>
        </div>
        
        {notifications.some(n => !n.isRead) && (
          <Button 
            variant="outline" 
            onClick={() => markAllRead()}
            disabled={isMarkingAll}
          >
            {isMarkingAll ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Check className="h-4 w-4 mr-2" />
            )}
            ทำเครื่องหมายอ่านแล้วทั้งหมด
          </Button>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 w-full justify-start overflow-x-auto">
          <TabsTrigger value="all">ทั้งหมด</TabsTrigger>
          <TabsTrigger value="unread">
            ยังไม่อ่าน
            {notifications.filter(n => !n.isRead).length > 0 && (
              <span className="ml-2 rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">
                {notifications.filter(n => !n.isRead).length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="jobs">งาน</TabsTrigger>
          <TabsTrigger value="social">โซเชียล</TabsTrigger>
          <TabsTrigger value="system">ระบบ</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
          <div className="bg-card border rounded-lg shadow-sm">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>กำลังโหลดการแจ้งเตือน...</p>
              </div>
            ) : filteredNotifications.length > 0 ? (
              <div className="divide-y">
                {filteredNotifications.map((notification) => (
                  <div key={notification.id} className="p-2">
                    <NotificationItem notification={notification} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-16 text-center text-muted-foreground">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Bell className="h-8 w-8 opacity-40" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-1">
                  ไม่มีการแจ้งเตือน
                </h3>
                <p className="max-w-sm">
                  {activeTab === "all" 
                    ? "คุณยังไม่มีการแจ้งเตือนใดๆ ในขณะนี้" 
                    : "ไม่มีการแจ้งเตือนในหมวดหมู่นี้"}
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
