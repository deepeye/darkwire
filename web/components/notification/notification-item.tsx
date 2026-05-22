"use client";

import type { Notification } from "@/types/notification";
import { NOTIFICATION_ICON_MAP } from "@/config/notification";

interface NotificationItemProps {
  item: Notification;
}

export function NotificationItem({ item }: NotificationItemProps) {
  const iconConfig = NOTIFICATION_ICON_MAP[item.type];

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-b border-border/50 hover:bg-accent/50 transition-colors ${
        item.isRead ? "" : "bg-primary/[0.04]"
      }`}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-base shrink-0"
        style={{ background: iconConfig.bg, color: iconConfig.color }}
      >
        {iconConfig.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-[13px] leading-relaxed">
          {item.actorName && <strong className="font-semibold">{item.actorName}</strong>}
          {item.actorName ? ` ${item.content.replace(item.actorName + " ", "")}` : item.content}
        </p>
        <p className="font-label text-[11px] text-muted-foreground mt-0.5">
          {new Date(item.createdAt).toLocaleDateString("zh-CN")}
        </p>
      </div>
    </div>
  );
}