import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Category } from "@/types/content";

interface CategoryGridProps {
  categories: Category[];
}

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

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {categories.map((cat) => (
        <Link key={cat.id} href={`/?category=${cat.id}`}>
          <Card className="group p-6 bg-card hover:border-primary transition-all duration-300 hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)] cursor-pointer">
            <div className="text-2xl mb-3">
              {categoryIcons[cat.iconSlug] ?? "🔍"}
            </div>
            <h3 className="font-heading text-base font-semibold group-hover:text-primary transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground font-body line-clamp-2">
              {cat.description}
            </p>
            <Badge className="mt-2 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
              {cat.itemCount} 内容
            </Badge>
          </Card>
        </Link>
      ))}
    </div>
  );
}