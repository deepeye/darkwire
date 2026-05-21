"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed, fetchCategories } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { CategoryChips } from "@/components/feed/category-chips";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { FeedItem } from "@/types/content";

export function FeedStream() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  const feedQuery = useInfiniteQuery({
    queryKey: contentKeys.feedList(1, 20),
    queryFn: ({ pageParam }) => fetchFeed(pageParam).then((res) => res),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.page < lastPage.pagination.totalPages) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
  });

  const allItems = feedQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const filteredItems = selectedCategory
    ? allItems.filter((item: FeedItem) => item.category.id === selectedCategory)
    : allItems;

  if (feedQuery.isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <FeedCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {categoriesQuery.data && (
        <CategoryChips
          categories={categoriesQuery.data}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item: FeedItem) => (
          <FeedCard key={item.id} item={item} />
        ))}
      </div>
      {feedQuery.hasNextPage && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => feedQuery.fetchNextPage()}
            disabled={feedQuery.isFetchingNextPage}
            className="font-body"
          >
            {feedQuery.isFetchingNextPage ? "加载中..." : "加载更多"}
          </Button>
        </div>
      )}
    </div>
  );
}