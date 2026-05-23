"use client";

import { HeroSection } from "@/components/hero/hero-section";
import { FeedStream } from "@/components/feed/feed-stream";
import { CategoryPortalGrid } from "@/components/home/category-portal-grid";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories } from "@/lib/api/content";

const HomePage = () => {
  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  return (
    <>
      <HeroSection />
      <div className="container px-6 py-8 space-y-10">
        {categoriesQuery.data && (
          <CategoryPortalGrid categories={categoriesQuery.data} />
        )}
        <FeedStream />
      </div>
    </>
  );
};

export default HomePage;