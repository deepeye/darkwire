import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { Comment } from "@/types/content";

export const commentKeys = {
  all: ["comments"] as const,
  list: (contentId: string) => [...commentKeys.all, contentId] as const,
};

export async function fetchComments(contentId: string) {
  return apiClient.get(`content/${contentId}/comments`).json<ApiResponse<Comment[]>>();
}

export async function postComment(contentId: string, text: string) {
  return apiClient.post(`content/${contentId}/comments`, { json: { text } }).json<ApiResponse<Comment>>();
}