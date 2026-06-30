import { apiClient } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { FeedItem, ContentDetail, Category } from "@/types/content";

const DEFAULT_FEED_PAGE_SIZE = 20;

export function fetchFeed(page: number, pageSize = DEFAULT_FEED_PAGE_SIZE, categoryId?: string) {
  const searchParams: Record<string, string | number> = { page, pageSize };
  if (categoryId) searchParams.category = categoryId;
  return apiClient
    .get("feed", { searchParams })
    .json<PaginatedResponse<FeedItem>>();
}

export function fetchContentById(id: string) {
  return apiClient.get(`content/${id}`).json<ApiResponse<ContentDetail>>();
}

export function fetchCategories() {
  return apiClient.get("categories").json<ApiResponse<Category[]>>();
}

export function searchContent(query: string, page: number = 1) {
  return apiClient
    .get("search", { searchParams: { q: query, page } })
    .json<PaginatedResponse<FeedItem>>();
}

export function fetchFeedServer(page: number, pageSize = DEFAULT_FEED_PAGE_SIZE) {
  const url = process.env.NEXT_PUBLIC_API_URL ?? "/api";
  return fetch(`${url}/feed?page=${page}&pageSize=${pageSize}`, {
    next: { revalidate: 60 },
  }).then((res) => res.json() as Promise<PaginatedResponse<FeedItem>>);
}

export const contentKeys = {
  all: ["content"] as const,
  feed: ["content", "feed"] as const,
  feedList: (page: number, pageSize: number, categoryId?: string) =>
    ["content", "feed", { page, pageSize, categoryId }] as const,
  detail: (id: string) => ["content", "detail", id] as const,
  categories: ["content", "categories"] as const,
  search: (query: string, page: number) =>
    ["content", "search", { query, page }] as const,
};