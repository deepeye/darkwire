"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchContentById, fetchFeed } from "@/lib/api/content";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { InteractionButtons } from "@/components/content/interaction-buttons";
import { SubscribeButton } from "@/components/content/subscribe-button";
import { RecommendedSidebar } from "@/components/content/recommended-sidebar";
import { CommentSection } from "@/components/content/comment-section";
import { AgeConfirmationModal } from "@/components/content/age-confirmation-modal";

const ContentDetailPage = () => {
  const params = useParams();
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const id = params.id as string;

  const detailQuery = useQuery({
    queryKey: contentKeys.detail(id),
    queryFn: () => fetchContentById(id).then((res) => res.data),
  });

  const recommendedQuery = useQuery({
    queryKey: contentKeys.feedList(1, 6),
    queryFn: () => fetchFeed(1, 6).then((res) => res.data),
  });

  if (detailQuery.isLoading) {
    return (
      <div className="container px-6 py-8 space-y-6">
        <Skeleton className="aspect-video w-full max-w-3xl rounded-lg" />
        <Skeleton className="h-8 w-3/4 rounded-lg" />
        <Skeleton className="h-4 w-1/2 rounded-lg" />
      </div>
    );
  }

  if (!detailQuery.data) {
    return (
      <div className="container px-6 py-8">
        <h1 className="font-heading text-3xl font-bold">内容不存在</h1>
      </div>
    );
  }

  const item = detailQuery.data;
  const needsAgeGate = item.isR18 && !ageConfirmed;

  if (needsAgeGate) {
    return (
      <div className="container px-6 py-8">
        <AgeConfirmationModal
          open={true}
          onConfirm={() => setAgeConfirmed(true)}
          onBack={() => window.history.back()}
        />
        <div className="aspect-video max-w-3xl rounded-lg overflow-hidden relative">
          <img
            src={item.thumbnailUrl}
            alt="R级内容"
            className="w-full h-full object-cover blur-[20px] brightness-50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-destructive text-destructive-foreground font-label text-xs px-2 py-1 rounded">
              18+
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container px-6 py-8">
      <div className="flex gap-8">
        <div className="flex-1 max-w-3xl space-y-6">
          {/* Player / Image area */}
          <div className="aspect-video rounded-lg bg-muted/50 flex items-center justify-center overflow-hidden">
            <motion.div
              initial={{ filter: "blur(20px)", opacity: 0.5 }}
              animate={{ filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="h-full w-full"
            >
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          {/* Metadata */}
          <div className="space-y-4">
            <h1 className="font-heading text-2xl font-bold">{item.title}</h1>
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={item.author.avatarUrl} alt={item.author.name} />
                <AvatarFallback className="font-label text-xs">
                  {item.author.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span className="font-body text-sm">{item.author.name}</span>
              <span className="font-label text-xs text-muted-foreground">
                {new Date(item.publishedAt).toLocaleDateString("zh-CN")}
              </span>
              <SubscribeButton authorName={item.author.name} subscriberCount={12450} />
            </div>
            <div className="flex items-center gap-2">
              <Badge className="font-label text-xs uppercase tracking-wider bg-secondary/20 text-secondary border-secondary/30">
                {item.category.name}
              </Badge>
              <span className="font-label text-xs text-muted-foreground">
                {(item.viewCount / 1000).toFixed(1)}k views
              </span>
            </div>
            <Separator />
            <InteractionButtons likeCount={item.likeCount} bookmarkCount={item.bookmarkCount} />
            <Separator />
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
            <p className="font-body text-sm leading-relaxed">
              {item.content}
            </p>
            <Separator />
            <CommentSection contentId={item.id} commentCount={item.commentCount} />
          </div>
        </div>

        {/* Recommended sidebar */}
        <aside className="w-72 flex-shrink-0 hidden lg:block">
          {recommendedQuery.data && (
            <RecommendedSidebar items={recommendedQuery.data} />
          )}
        </aside>
      </div>
    </div>
  );
};

export default ContentDetailPage;