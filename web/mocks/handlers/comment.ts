import { http, HttpResponse, delay } from "msw";
import commentsData from "../data/comments.json";
import type { Comment } from "@/types/content";

const data = commentsData as Comment[];

export const commentHandlers = [
  http.get("/api/content/:contentId/comments", async () => {
    await delay(300);
    return HttpResponse.json({ data, message: "ok" });
  }),

  http.post("/api/content/:contentId/comments", async ({ params, request }) => {
    await delay(200);
    const body = (await request.json()) as { text: string };
    const newComment: Comment = {
      id: `comment-new-${Date.now()}`,
      contentId: params.contentId as string,
      author: { id: "user-me", name: "我", avatarUrl: "https://i.pravatar.cc/150?u=me" },
      text: body.text,
      likeCount: 0,
      createdAt: new Date().toISOString(),
    };
    return HttpResponse.json({ data: newComment, message: "ok" });
  }),
];