"use client";

import { useQuery } from "@tanstack/react-query";
import { creatorKeys } from "@/lib/api/query-keys";
import { fetchCreatorStats } from "@/lib/api/creator";
import { StatCard } from "@/components/creator/stat-card";
import { Skeleton } from "@/components/ui/skeleton";

const CreatorDataPage = () => {
  const statsQuery = useQuery({
    queryKey: creatorKeys.stats,
    queryFn: () => fetchCreatorStats().then((res) => res.data),
  });

  if (statsQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">数据中心</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const stats = statsQuery.data;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold">数据中心</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="总浏览量" value={stats.totalViews.toLocaleString()} trend={stats.totalViewsTrend} />
        <StatCard label="总粉丝" value={stats.totalFollowers.toLocaleString()} trend={stats.totalFollowersTrend} />
        <StatCard label="总收益" value={`¥${stats.totalRevenue.toFixed(2)}`} trend={stats.totalRevenueTrend} />
        <StatCard label="内容数量" value={stats.contentCount.toString()} trend={stats.contentCountTrend} />
      </div>
    </div>
  );
};

export default CreatorDataPage;