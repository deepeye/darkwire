import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

const categoryIcons: Record<string, string> = {
  puzzle: "🧩",
  ghost: "👻",
  scroll: "📜",
  rocket: "🚀",
  anchor: "⚓",
  key: "🔑",
  pyramid: "🏛️",
  mountain: "🏔️",
  building: "🏢",
  brain: "🧠",
};

interface CategoryPortalCardProps {
  category: Category;
}

export function CategoryPortalCard({ category }: CategoryPortalCardProps) {
  return (
    <Link href={`/?category=${category.id}`}>
      <div
        className="group relative p-6 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,206,209,0.15)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        <div className="text-3xl mb-3 text-center">
          {categoryIcons[category.iconSlug] ?? "🔍"}
        </div>
        <h3 className="font-heading text-base font-semibold text-center group-hover:text-primary transition-colors">
          {category.name}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground font-body text-center line-clamp-2">
          {category.description}
        </p>
        <Badge className="absolute top-3 right-3 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
          {category.itemCount} 内容
        </Badge>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] rounded-full bg-primary/0 group-hover:bg-primary/60 transition-all duration-[400ms]" />
      </div>
    </Link>
  );
}