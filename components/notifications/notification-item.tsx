import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { th } from "date-fns/locale"
import { 
  UserPlus, 
  Eye, 
  Briefcase, 
  Award, 
  ThumbsUp, 
  MessageSquare, 
  Download,
  FileCheck,
  Bell
} from "lucide-react"

import { Notification } from "@/types"
import { useMarkAsRead } from "@/hooks/use-notifications"
import { cn } from "@/lib/utils"

const notificationIcons = {
  NEW_FOLLOWER: <UserPlus className="h-4 w-4 text-blue-500" />,
  PERSONA_VIEWED: <Eye className="h-4 w-4 text-purple-500" />,
  JOB_MATCH: <Briefcase className="h-4 w-4 text-green-500" />,
  SKILL_ENDORSED: <Award className="h-4 w-4 text-yellow-500" />,
  POST_LIKED: <ThumbsUp className="h-4 w-4 text-pink-500" />,
  POST_COMMENTED: <MessageSquare className="h-4 w-4 text-indigo-500" />,
  RESUME_DOWNLOADED: <Download className="h-4 w-4 text-teal-500" />,
  JOB_OFFER: <FileCheck className="h-4 w-4 text-emerald-500" />,
  SYSTEM: <Bell className="h-4 w-4 text-gray-500" />,
}

interface NotificationItemProps {
  notification: Notification
  onClick?: () => void
}

export function NotificationItem({ notification, onClick }: NotificationItemProps) {
  const { mutate: markAsRead } = useMarkAsRead()

  const handleClick = () => {
    if (!notification.isRead) {
      markAsRead(notification.id)
    }
    if (onClick) onClick()
  }

  const content = (
    <div 
      className={cn(
        "flex items-start gap-3 p-3 transition-colors hover:bg-muted/50 rounded-md",
        !notification.isRead && "bg-primary/5"
      )}
    >
      <div className="flex-shrink-0 mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-background border shadow-sm">
        {notificationIcons[notification.type as keyof typeof notificationIcons] || notificationIcons.SYSTEM}
      </div>
      
      <div className="flex-1 space-y-1 overflow-hidden">
        <p className={cn(
          "text-sm leading-tight text-foreground",
          !notification.isRead && "font-semibold"
        )}>
          {notification.title}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {notification.message}
        </p>
        <p className="text-[10px] text-muted-foreground pt-1 flex items-center">
          {formatDistanceToNow(new Date(notification.createdAt), { 
            addSuffix: true,
            locale: th 
          })}
        </p>
      </div>
      
      {!notification.isRead && (
        <div className="flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-2"></div>
      )}
    </div>
  )

  if (notification.link) {
    return (
      <Link href={notification.link} onClick={handleClick} className="block w-full">
        {content}
      </Link>
    )
  }

  return (
    <div onClick={handleClick} className="w-full cursor-pointer">
      {content}
    </div>
  )
}
