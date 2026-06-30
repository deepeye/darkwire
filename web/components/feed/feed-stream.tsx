"use client";

import { useSearchParams } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeaturedCard } from "@/components/feed/featured-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import type { FeedItem } from "@/types/content";

// Featured positions: items at index 0, 4, 8... get FeaturedCard
function isFeaturedPosition(index: number): boolean {
  return index % 4 === 0;
}

export function FeedStream() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") ?? undefined;
  const feedQuery = useInfiniteQuery({
    queryKey: contentKeys.feedList(1, 20, categoryId),
    queryFn: ({ pageParam }) => fetchFeed(pageParam, 20, categoryId).then((res) => res),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.pagination.page < lastPage.pagination.totalPages) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
  });

  const allItems = feedQuery.data?.pages.flatMap((page) => page.data) ?? [];

  if (feedQuery.isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <FeedCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
        {allItems.map((item: FeedItem, index: number) => {
          const cardDelay = index * 0.06;
          if (isFeaturedPosition(index)) {
            return (
              <RevealOnScroll key={item.id} delay={cardDelay} variant="slide">
                <div className="md:col-span-2 lg:col-span-2">
                  <FeaturedCard item={item} />
                </div>
              </RevealOnScroll>
            );
          }
          return (
            <RevealOnScroll key={item.id} delay={cardDelay} variant="slide">
              <FeedCard item={item} />
            </RevealOnScroll>
          );
        })}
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
    </section>
  );
}