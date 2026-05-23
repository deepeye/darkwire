import type { Category } from "@/types/content";
import { CategoryPortalCard } from "@/components/home/category-portal-card";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

interface CategoryPortalGridProps {
  categories: Category[];
}

export function CategoryPortalGrid({ categories }: CategoryPortalGridProps) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
        <span className="text-primary">✦</span> 探索迷宫
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => (
          <RevealOnScroll key={cat.id} delay={i * 0.06} variant="blur">
            <CategoryPortalCard category={cat} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}