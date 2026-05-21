"use client";

import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories, fetchFeed } from "@/lib/api/content";
import { CategoryGrid } from "@/components/explore/category-grid";
import { TrendingSection } from "@/components/explore/trending-section";
import { Skeleton } from "@/components/ui/skeleton";

const ExplorePage = () => {
  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  const trendingQuery = useQuery({
    queryKey: contentKeys.feedList(1, 8),
    queryFn: () => fetchFeed(1, 8).then((res) => res.data),
  });

  return (
    <div className="container px-6 py-8 space-y-10">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">探索与发现</h1>
        <p className="text-muted-foreground font-body">
          选择你感兴趣的领域，开启猎奇之旅
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="font-heading text-xl font-semibold">话题分类</h2>
        {categoriesQuery.isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : categoriesQuery.data ? (
          <CategoryGrid categories={categoriesQuery.data} />
        ) : null}
      </div>

      <div>
        {trendingQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-lg" />
            ))}
          </div>
        ) : trendingQuery.data ? (
          <TrendingSection items={trendingQuery.data} />
        ) : null}
      </div>
    </div>
  );
};

export default ExplorePage;