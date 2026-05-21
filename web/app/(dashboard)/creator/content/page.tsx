"use client";

import { useQuery } from "@tanstack/react-query";
import { creatorKeys } from "@/lib/api/query-keys";
import { fetchCreatorContent } from "@/lib/api/creator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  published: "bg-green-500/20 text-green-500 border-green-500/30",
  draft: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  reviewing: "bg-blue-500/20 text-blue-500 border-blue-500/30",
};

const statusLabels: Record<string, string> = {
  published: "已发布",
  draft: "草稿",
  reviewing: "审核中",
};

const typeLabels: Record<string, string> = {
  article: "文章",
  video: "视频",
  "image-set": "图集",
};

const CreatorContentPage = () => {
  const contentQuery = useQuery({
    queryKey: creatorKeys.content(1),
    queryFn: () => fetchCreatorContent(1).then((res) => res.data),
  });

  if (contentQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">内容管理</h1>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  const data = contentQuery.data;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">内容管理</h1>
      <div className="space-y-3">
        {data.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-card hover:bg-accent transition-colors">
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-base font-semibold truncate">{item.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                  {typeLabels[item.type]}
                </Badge>
                <Badge className={`font-label text-xs ${statusColors[item.status]}`}>
                  {statusLabels[item.status]}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground font-label">
              {item.publishedAt && (
                <span>{new Date(item.publishedAt).toLocaleDateString("zh-CN")}</span>
              )}
              <span>{item.viewCount.toLocaleString()} views</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatorContentPage;