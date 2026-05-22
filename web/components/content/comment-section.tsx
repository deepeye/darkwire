"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commentKeys } from "@/lib/api/query-keys";
import { fetchComments, postComment } from "@/lib/api/comment";
import { CommentItem } from "./comment-item";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface CommentSectionProps {
  contentId: string;
  commentCount: number;
}

export function CommentSection({ contentId, commentCount }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("");
  const queryClient = useQueryClient();

  const commentsQuery = useQuery({
    queryKey: commentKeys.list(contentId),
    queryFn: () => fetchComments(contentId).then((res) => res.data),
  });

  const postMutation = useMutation({
    mutationFn: (text: string) => postComment(contentId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.list(contentId) });
      setNewComment("");
    },
  });

  return (
    <div className="py-4">
      <h3 className="font-body text-sm font-semibold mb-4">
        评论 {commentCount.toLocaleString()}
      </h3>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <Input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="写下你的评论..."
          className="font-body text-sm"
        />
        <Button
          onClick={() => newComment.trim() && postMutation.mutate(newComment.trim())}
          disabled={!newComment.trim() || postMutation.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
        >
          {postMutation.isPending ? "发送中..." : "发送"}
        </Button>
      </div>

      {/* List */}
      {commentsQuery.isLoading && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-3 w-1/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      )}
      {commentsQuery.data && commentsQuery.data.map((c) => <CommentItem key={c.id} comment={c} />)}
    </div>
  );
}