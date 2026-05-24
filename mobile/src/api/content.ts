import { get, post } from '@/utils/request'
import { API } from '@/constants/api'
import type { ContentItem, ContentDetail, PaginatedResult } from './types/content'

/** Get content list */
export function getContentList(params: {
  page?: number
  pageSize?: number
  type?: string
  categoryId?: string
}) {
  return get<PaginatedResult<ContentItem>>(API.CONTENT_LIST, params)
}

/** Get content detail */
export function getContentDetail(id: string) {
  return get<ContentDetail>(API.CONTENT_DETAIL, { id })
}

/** Publish content */
export function publishContent(data: {
  title: string
  body: string
  type: string
  images?: string[]
  tags?: string[]
}) {
  return post<ContentItem>(API.CONTENT_PUBLISH, data)
}
