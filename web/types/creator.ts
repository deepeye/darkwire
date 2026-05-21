export interface CreatorStats {
  totalViews: number;
  totalViewsTrend: number;
  totalFollowers: number;
  totalFollowersTrend: number;
  totalRevenue: number;
  totalRevenueTrend: number;
  contentCount: number;
  contentCountTrend: number;
}

export interface CreatorContentItem {
  id: string;
  title: string;
  type: "article" | "video" | "image-set";
  status: "published" | "draft" | "reviewing";
  publishedAt: string | null;
  viewCount: number;
}