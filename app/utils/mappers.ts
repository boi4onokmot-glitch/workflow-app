import type {
  ApiCategory,
  ApiComment,
  ApiCustomer,
  ApiRequest,
  ApiTimelineEvent,
  ApiUser,
  Category,
  Comment,
  Customer,
  RequestItem,
  TimelineEvent,
  User,
} from '~/types'

const safeString = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback)

const safeDate = (value: unknown): string => safeString(value)

const nullableString = (value: unknown): string | null => (typeof value === 'string' ? value : null)

export function mapUser(api: ApiUser): User {
  return {
    id: safeString(api.id),
    name: safeString(api.name, 'Пользователь'),
    role: safeString(api.role),
    email: safeString(api.email),
    department: safeString(api.department),
    avatarInitials: safeString(api.avatarInitials, '?'),
  }
}

export function mapUsers(api: ApiUser[]): User[] {
  return Array.isArray(api) ? api.map(mapUser) : []
}

export function mapCustomer(api: ApiCustomer): Customer {
  return {
    id: safeString(api.id),
    name: safeString(api.name, 'Без имени'),
    email: nullableString(api.email),
    position: nullableString(api.position),
  }
}

export function mapCustomers(api: ApiCustomer[]): Customer[] {
  return Array.isArray(api) ? api.map(mapCustomer) : []
}

export function mapCategory(api: ApiCategory): Category {
  return {
    id: safeString(api.id),
    label: safeString(api.label, safeString(api.id)),
    color: safeString(api.color, 'gray'),
  }
}

export function mapCategories(api: ApiCategory[]): Category[] {
  return Array.isArray(api) ? api.map(mapCategory) : []
}

export function mapComment(api: ApiComment): Comment {
  return {
    id: safeString(api.id),
    author: safeString(api.authorName, 'Пользователь'),
    text: safeString(api.text),
    createdAt: safeDate(api.createdAt),
  }
}

export function mapComments(api: ApiComment[]): Comment[] {
  return Array.isArray(api) ? api.map(mapComment) : []
}

export function mapTimelineEvent(api: ApiTimelineEvent): TimelineEvent {
  return {
    id: safeString(api.id),
    type: api.type ?? 'created',
    label: safeString(api.label, 'Событие'),
    description: safeString(api.description),
    author: safeString(api.author),
    createdAt: safeDate(api.createdAt),
  }
}

export function mapTimeline(api: ApiTimelineEvent[]): TimelineEvent[] {
  return Array.isArray(api) ? api.map(mapTimelineEvent) : []
}

export function mapRequest(
  api: ApiRequest,
  deps: { users?: User[]; customers?: Customer[]; categories?: Category[] } = {},
): RequestItem {
  const assignee = api.assigneeId
    ? deps.users?.find((u) => u.id === api.assigneeId) ?? { id: api.assigneeId, name: 'Сотрудник' }
    : null

  const customer = deps.customers?.find((c) => c.id === api.customerId) ?? { id: safeString(api.customerId), name: 'Клиент' }
  const category = deps.categories?.find((c) => c.id === api.categoryId)

  return {
    id: safeString(api.id),
    number: safeString(api.number, safeString(api.id)),
    title: safeString(api.title, 'Без названия'),
    description: safeString(api.description),
    status: api.status ?? 'new',
    priority: api.priority ?? 'medium',
    category: category?.id as RequestItem['category'] ?? (safeString(api.categoryId) as RequestItem['category']),
    assignee,
    customer: { id: customer.id, name: customer.name },
    createdAt: safeDate(api.createdAt),
    updatedAt: safeDate(api.updatedAt),
    dueDate: nullableString(api.dueDate),
    commentCount: typeof api.commentCount === 'number' ? api.commentCount : (Array.isArray(api.comments) ? api.comments.length : 0),
    comments: mapComments(api.comments),
    timeline: mapTimeline(api.timeline),
  }
}

export function mapRequests(api: ApiRequest[], deps?: { users?: User[]; customers?: Customer[]; categories?: Category[] }): RequestItem[] {
  return Array.isArray(api) ? api.map((r) => mapRequest(r, deps)) : []
}

export function getCategoryLabelFallback(categoryId: string, categories: Category[]): string {
  return categories.find((c) => c.id === categoryId)?.label ?? categoryId
}