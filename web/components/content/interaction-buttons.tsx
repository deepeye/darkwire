"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Share2, Bookmark } from "lucide-react";

interface InteractionButtonsProps {
  likeCount: number;
  bookmarkCount: number;
}

export function InteractionButtons({ likeCount, bookmarkCount }: InteractionButtonsProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setLiked(!liked)}
        className={`font-body gap-1.5 ${liked ? "border-primary text-primary" : "text-muted-foreground"}`}
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-primary" : ""}`} />
        <span className="font-label">{likeCount + (liked ? 1 : 0)}</span>
      </Button>
      <Button variant="outline" size="sm" className="font-body gap-1.5 text-muted-foreground">
        <Share2 className="h-4 w-4" />
        分享
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setBookmarked(!bookmarked)}
        className={`font-body gap-1.5 ${bookmarked ? "border-primary text-primary" : "text-muted-foreground"}`}
      >
        <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-primary" : ""}`} />
        <span className="font-label">{bookmarkCount + (bookmarked ? 1 : 0)}</span>
      </Button>
    </div>
  );
}