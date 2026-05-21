import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface RecommendedSidebarProps {
  items: FeedItem[];
}

export function RecommendedSidebar({ items }: RecommendedSidebarProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading text-lg font-semibold">推荐内容</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <Link key={item.id} href={`${ROUTES.CONTENT}/${item.id}`}>
            <div className="group flex gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-20 h-14 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-heading text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <Badge className="mt-1 font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                  {item.category.name}
                </Badge>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}