import type { ApiRequest, ApiRequestListQuery, ApiRequestListResponse, ApiRequestSortBy, ApiSortDir } from '../types/api'
import { rawRequests } from '../data/requests'

const PRIORITY_WEIGHT: Record<string, number> = { low: 1, medium: 2, high: 3, critical: 4 }
const STATUS_ORDER: Record<string, number> = { new: 0, in_progress: 1, on_review: 2, done: 3, closed: 4 }
const ALLOWED_SORT: ApiRequestSortBy[] = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'status', 'title']
const ALLOWED_DIR: ApiSortDir[] = ['asc', 'desc']

export function queryRequests(query: ApiRequestListQuery = {}): ApiRequestListResponse {
  const search = typeof query.search === 'string' ? query.search.trim().toLowerCase() : ''
  const status = query.status ?? 'all'
  const priority = query.priority ?? 'all'
  const sortBy = ALLOWED_SORT.includes(query.sortBy ?? 'createdAt') ? (query.sortBy as ApiRequestSortBy) : 'createdAt'
  const sortDir = ALLOWED_DIR.includes(query.sortDir ?? 'desc') ? (query.sortDir as ApiSortDir) : 'desc'
  const page = Math.max(1, query.page || 1)
  const pageSize = Math.min(50, Math.max(1, query.pageSize || 6))

  let result = rawRequests

  if (search) {
    result = result.filter((r) => `${r.number} ${r.title} ${r.description} ${r.customerId}`.toLowerCase().includes(search))
  }

  if (status !== 'all') {
    result = result.filter((r) => r.status === status)
  }

  if (priority !== 'all') {
    result = result.filter((r) => r.priority === priority)
  }

  const sorted = [...result].sort((a, b) => {
    let cmp = 0
    switch (sortBy) {
      case 'title':
        cmp = a.title.localeCompare(b.title, 'ru')
        break
      case 'status':
        cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]
        break
      case 'priority':
        cmp = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]
        break
      case 'dueDate':
        cmp = (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')
        break
      case 'updatedAt':
      case 'createdAt':
      default:
        cmp = a[sortBy].localeCompare(b[sortBy])
    }
    return sortDir === 'asc' ? cmp : -cmp
  })

  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const start = (page - 1) * pageSize
  const items = sorted.slice(start, start + pageSize).map((r) => ({
    ...r,
    commentCount: r.comments.length,
  }))

  return { items, total, page, pageSize, totalPages }
}

export function findRequest(id: string): ApiRequest | null {
  const raw = rawRequests.find((r) => r.id === id || r.number === id)
  if (!raw) return null
  return { ...raw, commentCount: raw.comments.length }
}