"use client"

import { useQuery } from "@tanstack/react-query"
import { Briefcase, Eye, Calendar, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ApplicationStatsCard({ userId }: { userId: string }) {
  const { data } = useQuery({
    queryKey: ["applications", userId, "stats"],
    queryFn: async () => {
      const res = await fetch(`/api/applications?userId=${userId}&limit=1`)
      if (!res.ok) throw new Error("Failed to fetch application stats")
      return res.json()
    },
    enabled: !!userId,
  })

  const stats = data?.stats || { TOTAL: 0, VIEWED: 0, INTERVIEW: 0, OFFER: 0 }

  const cards = [
    {
      title: "งานที่สมัครทั้งหมด",
      value: stats.TOTAL,
      icon: Briefcase,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      title: "บริษัทเปิดดูแล้ว",
      value: stats.VIEWED,
      icon: Eye,
      color: "text-amber-600 dark:text-amber-400",
      bgColor: "bg-amber-100 dark:bg-amber-900/20"
    },
    {
      title: "รอสัมภาษณ์",
      value: stats.INTERVIEW,
      icon: Calendar,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      title: "ได้รับข้อเสนอ",
      value: stats.OFFER + stats.HIRED,
      icon: Award,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/20"
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-x-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground truncate">
                    {card.title}
                  </p>
                  <div className="flex items-baseline mt-1 space-x-2">
                    <h2 className="text-3xl font-bold tracking-tight">
                      {card.value}
                    </h2>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${card.bgColor}`}>
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
