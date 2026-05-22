export type NotificationType = "new_content" | "approval" | "revenue" | "subscription" | "comment" | "system";
export type NotificationTab = "all" | "interaction" | "system";

export interface Notification {
  id: string;
  type: NotificationType;
  content: string;
  isRead: boolean;
  createdAt: string;
  actorName?: string;
  actorAvatarUrl?: string;
}

