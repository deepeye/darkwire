import { http, HttpResponse, delay } from "msw";
import creatorStats from "../data/creator-stats.json";
import feedItems from "../data/feed-items.json";

export const creatorHandlers = [
  http.get("/api/creator/stats", async () => {
    await delay(200);
    return HttpResponse.json({ data: creatorStats, message: "success" });
  }),

  http.get("/api/creator/content", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get("page") ?? "1");
    const pageSize = 10;

    const creatorItems = feedItems.slice(0, 6).map((item) => ({
      id: item.id,
      title: item.title,
      type: item.type,
      status: "published" as const,
      publishedAt: item.publishedAt,
      viewCount: item.viewCount,
    }));

    const start = (page - 1) * pageSize;
    const paginatedItems = creatorItems.slice(start, start + pageSize);

    return HttpResponse.json({
      data: { items: paginatedItems, total: creatorItems.length },
      message: "success",
    });
  }),
];