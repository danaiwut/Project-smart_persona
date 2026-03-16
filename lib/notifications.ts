import { NotificationType } from "@/types"

export async function createNotification(
  userId: string,
  type: NotificationType,
  data: {
    title: string
    message: string
    link?: string
    metadata?: any
  }
) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/notifications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        type,
        ...data,
      }),
    })

    if (!res.ok) {
      throw new Error("Failed to create notification")
    }

    return await res.json()
  } catch (error) {
    console.error("[NOTIFICATIONS]", error)
    return null
  }
}
