"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { userKeys } from "@/lib/api/query-keys";
import { fetchUserProfile, fetchUserContent } from "@/lib/api/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FeedCard } from "@/components/feed/feed-card";
import { Skeleton } from "@/components/ui/skeleton";

const UserProfilePage = () => {
  const params = useParams();
  const id = params.id as string;

  const profileQuery = useQuery({
    queryKey: userKeys.profile(id),
    queryFn: () => fetchUserProfile(id).then((res) => res.data),
  });

  const contentQuery = useQuery({
    queryKey: userKeys.content(id, 1),
    queryFn: () => fetchUserContent(id, 1).then((res) => res.data),
  });

  if (profileQuery.isLoading) {
    return (
      <div className="container px-6 py-8 space-y-6">
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (!profileQuery.data) {
    return (
      <div className="container px-6 py-8">
        <h1 className="font-heading text-3xl font-bold">用户不存在</h1>
      </div>
    );
  }

  const profile = profileQuery.data;

  return (
    <div className="container px-6 py-8 space-y-8">
      <div className="flex items-center gap-6">
        <Avatar className="h-20 w-20">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} />
          <AvatarFallback className="font-label text-xl">
            {profile.name.slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2 flex-1">
          <h1 className="font-heading text-2xl font-bold">{profile.name}</h1>
          <p className="font-body text-sm text-muted-foreground">{profile.bio}</p>
          <div className="flex items-center gap-4 text-sm font-label">
            <span>{profile.followerCount.toLocaleString()} 粉丝</span>
            <span>{profile.followingCount.toLocaleString()} 关注</span>
          </div>
        </div>
        <Button
          variant={profile.isFollowing ? "outline" : "default"}
          className={`font-body ${profile.isFollowing ? "" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
        >
          {profile.isFollowing ? "已关注" : "关注"}
        </Button>
      </div>
      <Separator />
      <div>
        <h2 className="font-heading text-xl font-semibold mb-4">发布的内容</h2>
        {contentQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-lg" />)}
          </div>
        ) : contentQuery.data && contentQuery.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contentQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
          </div>
        ) : (
          <p className="text-muted-foreground font-body">暂无内容</p>
        )}
      </div>
    </div>
  );
};

export default UserProfilePage;