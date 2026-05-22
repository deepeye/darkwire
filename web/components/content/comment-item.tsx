"use client";

import type { Comment } from "@/types/content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CommentItemProps {
  comment: Comment;
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <div className="flex gap-3 mb-4">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
        <AvatarFallback className="font-label text-xs">
          {comment.author.name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-body text-xs text-muted-foreground mb-0.5">{comment.author.name}</p>
        <p className="font-body text-[13px] leading-relaxed">{comment.text}</p>
        <div className="flex gap-4 mt-1 font-label text-[11px] text-muted-foreground">
          <span>👍 {comment.likeCount}</span>
          <span>回复</span>
          <span>{new Date(comment.createdAt).toLocaleDateString("zh-CN")}</span>
        </div>
      </div>
    </div>
  );
}