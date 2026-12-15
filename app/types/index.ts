export type RequestStatus = 'new' | 'in_progress' | 'on_review' | 'done' | 'closed'

export type RequestPriority = 'low' | 'medium' | 'high' | 'critical'

export type RequestCategory = 'support' | 'finance' | 'it' | 'hr' | 'legal' | 'marketing'

export interface Comment {
  id: string
  author: string
  text: string
  createdAt: string
}

export type TimelineEventType = 'created' | 'status' | 'comment' | 'priority' | 'assignee'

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
  assignee: string | null
  author: string
  createdAt: string
  updatedAt: string
  dueDate: string | null
  comments: Comment[]
  timeline: TimelineEvent[]
}

export interface User {
  id: string
  name: string
  role: string
  email: string
  department: string
  avatarInitials: string
}

export interface RequestFilters {
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  search: string
}

export const REQUEST_STATUSES: RequestStatus[] = ['new', 'in_progress', 'on_review', 'done', 'closed']

export const REQUEST_PRIORITIES: RequestPriority[] = ['low', 'medium', 'high', 'critical']

export const REQUEST_CATEGORIES: RequestCategory[] = ['support', 'finance', 'it', 'hr', 'legal', 'marketing']