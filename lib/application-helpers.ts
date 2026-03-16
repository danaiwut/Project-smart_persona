import { ApplicationStatus, HiringStage } from "@/types"

export function getStatusColor(status: ApplicationStatus | string): string {
  switch (status) {
    case "APPLIED":
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
    case "VIEWED":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
    case "SHORTLISTED":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"
    case "INTERVIEW":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300"
    case "OFFER":
      return "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
    case "HIRED":
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300"
    case "REJECTED":
      return "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"
    case "WITHDRAWN":
      return "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
  }
}

export function getStatusLabel(status: ApplicationStatus | string): string {
  switch (status) {
    case "APPLIED":
      return "สมัครแล้ว"
    case "VIEWED":
      return "กำลังพิจารณา"
    case "SHORTLISTED":
      return "ผ่านเข้ารอบ"
    case "INTERVIEW":
      return "สัมภาษณ์"
    case "OFFER":
      return "ยื่นข้อเสนอ"
    case "HIRED":
      return "รับเข้าทำงาน"
    case "REJECTED":
      return "ไม่ผ่าน"
    case "WITHDRAWN":
      return "ยกเลิกแล้ว"
    default:
      return status as string
  }
}

export function getStageProgress(stage: HiringStage | string): number {
  const stages = ["APPLIED", "REVIEWED", "INTERVIEW", "OFFER", "HIRED"]
  const index = stages.indexOf(stage as string)
  return index === -1 ? 0 : Math.max(10, (index / (stages.length - 1)) * 100)
}

export function canWithdraw(status: ApplicationStatus | string): boolean {
  return ["APPLIED", "VIEWED"].includes(status as string)
}
