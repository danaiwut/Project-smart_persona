import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useNotificationStore } from "@/stores/notification-store"
import { setupNotificationListener } from "@/lib/supabase-realtime"
import { useEffect } from "react"
import { Notification } from "@/types"

export function useNotifications(userId: string) {
  const queryClient = useQueryClient()
  const { setNotifications, addNotification } = useNotificationStore()

  // Fetch initial notifications
  const query = useQuery({
    queryKey: ["notifications", userId],
    queryFn: async () => {
      const res = await fetch("/api/notifications")
      if (!res.ok) throw new Error("Failed to fetch notifications")
      const data = await res.json()
      setNotifications(data.notifications)
      return data.notifications as Notification[]
    },
    enabled: !!userId,
  })

  // Set up realtime subscription
  useEffect(() => {
    if (!userId) return

    const unsubscribe = setupNotificationListener(userId, (payload) => {
      addNotification(payload.new)
      queryClient.invalidateQueries({ queryKey: ["notifications", userId] })
    })

    return () => {
      unsubscribe()
    }
  }, [userId, addNotification, queryClient])

  return query
}

export function useUnreadCount() {
  const { unreadCount } = useNotificationStore()
  return unreadCount
}

export function useMarkAsRead() {
  const queryClient = useQueryClient()
  const { markRead } = useNotificationStore()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/notifications/${id}`, {
        method: "PATCH",
      })
      if (!res.ok) throw new Error("Failed to mark notification as read")
      return res.json()
    },
    onMutate: async (id) => {
      // Optimistic update
      markRead(id)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] })
    },
  })
}

export function useMarkAllRead() {
  const queryClient = useQueryClient()
  const { markAllRead } = useNotificationStore()

  return useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
      })
      if (!res.ok) throw new Error("Failed to mark all notifications as read")
      return res.json()
    },
    onMutate: async () => {
      // Optimistic update
      markAllRead()
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] })
    },
  })
}
