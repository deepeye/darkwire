import { http, HttpResponse, delay } from "msw";
import feedItems from "../data/feed-items.json";
import categories from "../data/categories.json";
import type { PaginatedResponse } from "@/types/api";
import type { FeedItem, ContentDetail } from "@/types/content";

const PAGE_SIZE = 20;

export const contentHandlers = [
  http.get("/api/feed", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = parseInt(url.searchParams.get("pageSize") ?? String(PAGE_SIZE));

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedItems = feedItems.slice(start, end);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedItems as FeedItem[],
      pagination: {
        page,
        pageSize,
        totalItems: feedItems.length,
        totalPages: Math.ceil(feedItems.length / pageSize),
      },
    };

    return HttpResponse.json(response);
  }),

  http.get("/api/content/:id", async ({ params }) => {
    await delay(150);
    const item = feedItems.find((i) => i.id === params.id);
    if (!item) {
      return HttpResponse.json({ message: "内容不存在", code: "NOT_FOUND" }, { status: 404 });
    }

    const detail: ContentDetail = {
      ...(item as FeedItem),
      content: `这是${item.type === "article" ? "文章" : item.type === "video" ? "视频" : "图集"}的完整内容。${item.summary}。详细内容在此展开...`,
      tags: [item.category.slug, "猎奇", "探索"],
      commentCount: Math.floor(item.viewCount * 0.02),
      bookmarkCount: Math.floor(item.likeCount * 0.3),
    };

    return HttpResponse.json({ data: detail, message: "success" });
  }),

  http.get("/api/categories", async () => {
    await delay(100);
    return HttpResponse.json({ data: categories, message: "success" });
  }),

  http.get("/api/search", async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const query = url.searchParams.get("q") ?? "";
    const page = parseInt(url.searchParams.get("page") ?? "1");

    const results = feedItems.filter(
      (item) =>
        item.title.includes(query) ||
        item.summary.includes(query) ||
        item.category.name.includes(query),
    );

    const start = (page - 1) * PAGE_SIZE;
    const paginatedResults = results.slice(start, start + PAGE_SIZE);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedResults as FeedItem[],
      pagination: {
        page,
        pageSize: PAGE_SIZE,
        totalItems: results.length,
        totalPages: Math.ceil(results.length / PAGE_SIZE),
      },
    };

    return HttpResponse.json(response);
  }),
];