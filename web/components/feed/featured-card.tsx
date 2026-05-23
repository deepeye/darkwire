import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface FeaturedCardProps {
  item: FeedItem;
}

export function FeaturedCard({ item }: FeaturedCardProps) {
  return (
    <Link href={`${ROUTES.CONTENT}/${item.id}`}>
      <div
        className="group relative overflow-hidden rounded-xl bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,206,209,0.15),0_0_30px_rgba(139,0,0,0.08)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        <div className="relative aspect-[21/9] overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          {item.isR18 && (
            <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground font-label text-xs">
              R18
            </Badge>
          )}
        </div>
        <div className="p-5 space-y-2">
          <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
            {item.category.name}
          </Badge>
          <h2 className="font-heading text-xl font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {item.title}
          </h2>
          {item.summary && (
            <p className="font-body text-sm text-muted-foreground line-clamp-2">
              {item.summary}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-label">
            <span>{(item.viewCount / 1000).toFixed(1)}k views</span>
            <span>{item.likeCount} likes</span>
          </div>
        </div>
      </div>
    </Link>
  );
}