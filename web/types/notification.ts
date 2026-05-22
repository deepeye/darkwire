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

export const NOTIFICATION_ICON_MAP: Record<NotificationType, { emoji: string; bg: string; color: string }> = {
  new_content: { emoji: "🔔", bg: "rgba(196,30,58,0.15)", color: "var(--blood)" },
  approval: { emoji: "✅", bg: "rgba(16,185,129,0.15)", color: "#10b981" },
  revenue: { emoji: "💰", bg: "rgba(212,160,23,0.15)", color: "#d4a017" },
  subscription: { emoji: "👤", bg: "var(--void-4)", color: "inherit" },
  comment: { emoji: "💬", bg: "var(--void-4)", color: "inherit" },
  system: { emoji: "📢", bg: "var(--void-4)", color: "inherit" },
};