import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ROUTES } from "@/constants";
import type { FeedItem } from "@/types/content";

interface FeedCardProps {
  item: FeedItem;
}

export function FeedCard({ item }: FeedCardProps) {
  return (
    <Link href={`${ROUTES.CONTENT}/${item.id}`}>
      <div
        className="group overflow-hidden rounded-lg bg-[rgba(255,255,255,0.03)] backdrop-blur-[20px] border border-[rgba(0,206,209,0.08)] transition-all hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(0,206,209,0.15),0_0_30px_rgba(139,0,0,0.08)]"
        style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {/* Thumbnail with cinematic gradient overlay */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {item.isR18 && (
            <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground font-label text-xs">
              R18
            </Badge>
          )}
          {item.type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/50 p-3">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="p-4 space-y-2">
          <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
            {item.category.name}
          </Badge>
          <h3 className="font-heading text-base font-semibold line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src={item.author.avatarUrl} alt={item.author.name} />
                <AvatarFallback className="font-label text-[10px]">
                  {item.author.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span>{item.author.name}</span>
            </div>
            <div className="flex items-center gap-3 font-label">
              <span>{(item.viewCount / 1000).toFixed(1)}k views</span>
              <span>{item.likeCount} likes</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}