export type ApiRequestStatus = 'new' | 'in_progress' | 'on_review' | 'done' | 'closed'

export type ApiRequestPriority = 'low' | 'medium' | 'high' | 'critical'

export type ApiRequestSortBy = 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'status' | 'title'
export type ApiSortDir = 'asc' | 'desc'

export interface ApiUser {
  id: string
  name: string
  role: string
  email: string
  department: string
  avatarInitials: string
}

export interface ApiCustomer {
  id: string
  name: string
  email: string | null
  position: string | null
}

export interface ApiCategory {
  id: string
  label: string
  color: string
}

export interface ApiComment {
  id: string
  authorId: string
  authorName: string
  text: string
  createdAt: string
}

export interface ApiTimelineEvent {
  id: string
  type: 'created' | 'status' | 'comment' | 'priority' | 'assignee'
  label: string
  description: string
  author: string
  createdAt: string
}

export interface ApiRequest {
  id: string
  number: string
  title: string
  description: string
  status: ApiRequestStatus
  priority: ApiRequestPriority
  categoryId: string
  assigneeId: string | null
  customerId: string
  createdAt: string
  updatedAt: string
  dueDate: string | null
  commentCount: number
  comments: ApiComment[]
  timeline: ApiTimelineEvent[]
}

export interface ApiRequestListResponse {
  items: ApiRequest[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiRequestListQuery {
  search?: string
  status?: ApiRequestStatus | 'all'
  priority?: ApiRequestPriority | 'all'
  sortBy?: ApiRequestSortBy
  sortDir?: ApiSortDir
  page?: number
  pageSize?: number
  simulate?: '429' | '500'
}

export interface ApiErrorBody {
  statusCode: number
  message: string
  hint?: string
}