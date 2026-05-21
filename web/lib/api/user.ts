import { apiClient } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { FeedItem } from "@/types/content";

interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followerCount: number;
  followingCount: number;
  isFollowing: boolean;
}

export function fetchUserProfile(id: string) {
  return apiClient.get(`user/${id}`).json<ApiResponse<UserProfile>>();
}

export function fetchUserContent(id: string, page: number = 1) {
  return apiClient
    .get(`user/${id}/content`, { searchParams: { page } })
    .json<PaginatedResponse<FeedItem>>();
}

export const userKeys = {
  all: ["user"] as const,
  profile: (id: string) => ["user", "profile", id] as const,
  content: (id: string, page: number) =>
    ["user", "content", id, { page }] as const,
};