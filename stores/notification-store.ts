import { create } from "zustand"
import { Notification } from "@/types"

interface NotificationStore {
  notifications: Notification[]
  unreadCount: number
  setNotifications: (notifications: Notification[]) => void
  addNotification: (notification: Notification) => void
  markRead: (id: string) => void
  markAllRead: () => void
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  unreadCount: 0,
  setNotifications: (notifications: Notification[]) =>
    set({
      notifications,
      unreadCount: notifications.filter((n: Notification) => !n.isRead).length,
    }),
  addNotification: (notification: Notification) =>
    set((state: NotificationStore) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + (notification.isRead ? 0 : 1),
    })),
  markRead: (id: string) =>
    set((state: NotificationStore) => {
      const notifications = state.notifications.map((n: Notification) =>
        n.id === id ? { ...n, isRead: true } : n
      )
      return {
        notifications,
        unreadCount: notifications.filter((n: Notification) => !n.isRead).length,
      }
    }),
  markAllRead: () =>
    set((state: NotificationStore) => ({
      notifications: state.notifications.map((n: Notification) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),
}))
