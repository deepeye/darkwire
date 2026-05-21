import { http, HttpResponse, delay } from "msw";
import users from "../data/users.json";
import feedItems from "../data/feed-items.json";
import type { PaginatedResponse } from "@/types/api";
import type { FeedItem } from "@/types/content";

export const userHandlers = [
  http.get("/api/user/:id", async ({ params }) => {
    await delay(150);
    const user = users.find((u) => u.id === params.id);
    if (!user) {
      return HttpResponse.json({ message: "用户不存在", code: "NOT_FOUND" }, { status: 404 });
    }
    return HttpResponse.json({ data: user, message: "success" });
  }),

  http.get("/api/user/:id/content", async ({ params, request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = 10;

    const userItems = feedItems.filter((item) => item.author.id === params.id);
    const start = (page - 1) * pageSize;
    const paginatedItems = userItems.slice(start, start + pageSize);

    const response: PaginatedResponse<FeedItem> = {
      data: paginatedItems as FeedItem[],
      pagination: {
        page,
        pageSize,
        totalItems: userItems.length,
        totalPages: Math.ceil(userItems.length / pageSize),
      },
    };

    return HttpResponse.json(response);
  }),
];