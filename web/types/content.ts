export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconSlug: string;
  itemCount: number;
}

export interface FeedItemAuthor {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface FeedItem {
  id: string;
  type: "article" | "video" | "image-set";
  title: string;
  summary: string;
  thumbnailUrl: string;
  category: Category;
  author: FeedItemAuthor;
  viewCount: number;
  likeCount: number;
  publishedAt: string;
  isR18: boolean;
}

export interface ContentDetail extends FeedItem {
  content: string;
  tags: string[];
  commentCount: number;
  bookmarkCount: number;
}

export interface SearchResult {
  id: string;
  type: "feed-item";
  item: FeedItem;
  relevance: number;
}

export interface Comment {
  id: string;
  contentId: string;
  author: FeedItemAuthor;
  text: string;
  likeCount: number;
  createdAt: string;
}