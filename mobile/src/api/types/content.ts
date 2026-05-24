/** Content list item */
export interface ContentItem {
  id: string
  title: string
  cover: string
  author: {
    id: string
    nickname: string
    avatar: string
  }
  type: string
  stats: {
    views: number
    likes: number
    comments: number
  }
  createdAt: string
}

/** Content detail */
export interface ContentDetail extends ContentItem {
  body: string
  images: string[]
  tags: string[]
  isLiked: boolean
  isCollected: boolean
}

/** Paginated list response */
export interface PaginatedResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
