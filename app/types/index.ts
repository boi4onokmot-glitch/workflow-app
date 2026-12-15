export type RequestStatus = 'new' | 'in_progress' | 'on_review' | 'done' | 'closed'

export type RequestPriority = 'low' | 'medium' | 'high' | 'critical'

export type RequestCategory = 'support' | 'finance' | 'it' | 'hr' | 'legal' | 'marketing'

export type RequestSortBy = 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'status' | 'title'
export type SortDir = 'asc' | 'desc'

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

export type ApiTimelineEventType = 'created' | 'status' | 'comment' | 'priority' | 'assignee'

export interface ApiTimelineEvent {
  id: string
  type: ApiTimelineEventType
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
  status: RequestStatus
  priority: RequestPriority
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
  status?: RequestStatus | 'all'
  priority?: RequestPriority | 'all'
  sortBy?: RequestSortBy
  sortDir?: SortDir
  page?: number
  pageSize?: number
  simulate?: '429' | '500'
}

export interface ApiErrorBody {
  statusCode: number
  message: string
  hint?: string
}

// --- View-модели (после маппинга API → UI) ---

export interface Comment {
  id: string
  author: string
  text: string
  createdAt: string
}

export type TimelineEventType = ApiTimelineEventType

export interface TimelineEvent {
  id: string
  type: TimelineEventType
  label: string
  description: string
  author: string
  createdAt: string
}

export interface RequestItem {
  id: string
  number: string
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  category: RequestCategory
  assignee: { id: string; name: string } | null
  customer: { id: string; name: string }
  createdAt: string
  updatedAt: string
  dueDate: string | null
  commentCount: number
  comments: Comment[]
  timeline: TimelineEvent[]
}

export interface RequestFilters {
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  search: string
}

export interface User {
  id: string
  name: string
  role: string
  email: string
  department: string
  avatarInitials: string
}

export interface Customer {
  id: string
  name: string
  email: string | null
  position: string | null
}

export interface Category {
  id: string
  label: string
  color: string
}

export const REQUEST_STATUSES: RequestStatus[] = ['new', 'in_progress', 'on_review', 'done', 'closed']

export const REQUEST_PRIORITIES: RequestPriority[] = ['low', 'medium', 'high', 'critical']

export const REQUEST_CATEGORIES: RequestCategory[] = ['support', 'finance', 'it', 'hr', 'legal', 'marketing']

export const REQUEST_SORT_BY: RequestSortBy[] = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'status', 'title']