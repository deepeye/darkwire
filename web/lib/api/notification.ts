import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { Notification, NotificationTab } from "@/types/notification";

export const notificationKeys = {
  all: ["notifications"] as const,
  list: (tab: NotificationTab) => [...notificationKeys.all, tab] as const,
};

export async function fetchNotifications(tab: NotificationTab) {
  return apiClient.get("notifications", { searchParams: { tab } }).json<ApiResponse<Notification[]>>();
}