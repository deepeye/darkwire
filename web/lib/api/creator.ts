import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { CreatorStats, CreatorContentItem } from "@/types/creator";

export function fetchCreatorStats() {
  return apiClient.get("creator/stats").json<ApiResponse<CreatorStats>>();
}

export function fetchCreatorContent(page: number = 1) {
  return apiClient
    .get("creator/content", { searchParams: { page } })
    .json<ApiResponse<{ items: CreatorContentItem[]; total: number }>>();
}

export const creatorKeys = {
  all: ["creator"] as const,
  stats: ["creator", "stats"] as const,
  content: (page: number) => ["creator", "content", { page }] as const,
};