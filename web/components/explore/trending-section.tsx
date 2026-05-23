import Link from "next/link";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface TrendingSectionProps {
  items: FeedItem[];
}

export function TrendingSection({ items }: TrendingSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
        <span className="text-destructive">🔥</span> 热门内容
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <Link key={item.id} href={`${ROUTES.CONTENT}/${item.id}`}>
            <div className="group flex gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all hover:border-primary/40">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-24 h-16 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-heading text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs font-label text-muted-foreground">
                  {(item.viewCount / 1000).toFixed(1)}k views
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}