"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { notificationKeys } from "@/lib/api/query-keys";
import { fetchNotifications } from "@/lib/api/notification";
import { NotificationItem } from "./notification-item";
import { Skeleton } from "@/components/ui/skeleton";
import type { NotificationTab } from "@/types/notification";

const TABS: { key: NotificationTab; label: string }[] = [
  { key: "all", label: "通知" },
  { key: "interaction", label: "互动" },
  { key: "system", label: "系统" },
];

export function NotificationList() {
  const [activeTab, setActiveTab] = useState<NotificationTab>("all");

  const query = useQuery({
    queryKey: notificationKeys.list(activeTab),
    queryFn: () => fetchNotifications(activeTab).then((res) => res.data),
  });

  return (
    <div>
      {/* Tabs */}
      <div className="flex sticky top-0 z-50 bg-card border-b border-border/50">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3 text-center font-body text-[13px] relative transition-colors ${
              activeTab === tab.key
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-primary rounded-[1px]" />
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {query.isLoading && (
        <div className="space-y-4 p-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}
      {query.data && query.data.length > 0 && (
        <div>
          {query.data.map((item) => <NotificationItem key={item.id} item={item} />)}
        </div>
      )}
      {query.data && query.data.length === 0 && (
        <p className="font-body text-muted-foreground text-center py-12">暂无通知</p>
      )}
    </div>
  );
}