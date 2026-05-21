import { z } from "zod";

const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  iconSlug: z.string(),
  itemCount: z.number(),
});

const feedItemAuthorSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string(),
});

export const feedItemSchema = z.object({
  id: z.string(),
  type: z.enum(["article", "video", "image-set"]),
  title: z.string(),
  summary: z.string(),
  thumbnailUrl: z.string(),
  category: categorySchema,
  author: feedItemAuthorSchema,
  viewCount: z.number(),
  likeCount: z.number(),
  publishedAt: z.string(),
  isR18: z.boolean(),
});

export const contentDetailSchema = feedItemSchema.extend({
  content: z.string(),
  tags: z.array(z.string()),
  commentCount: z.number(),
  bookmarkCount: z.number(),
});