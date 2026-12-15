import type { RequestCategory, RequestPriority, RequestStatus } from '~/types'

export interface StatusMeta {
  label: string
  tone: 'gray' | 'blue' | 'amber' | 'green' | 'purple'
}

export const STATUS_META: Record<RequestStatus, StatusMeta> = {
  new: { label: 'Новая', tone: 'blue' },
  in_progress: { label: 'В работе', tone: 'amber' },
  on_review: { label: 'На проверке', tone: 'purple' },
  done: { label: 'Выполнена', tone: 'green' },
  closed: { label: 'Закрыта', tone: 'gray' },
}

export interface PriorityMeta {
  label: string
  tone: 'gray' | 'blue' | 'amber' | 'red'
}

export const PRIORITY_META: Record<RequestPriority, PriorityMeta> = {
  low: { label: 'Низкий', tone: 'gray' },
  medium: { label: 'Средний', tone: 'blue' },
  high: { label: 'Высокий', tone: 'amber' },
  critical: { label: 'Критический', tone: 'red' },
}

export const CATEGORY_META: Record<RequestCategory, string> = {
  support: 'Поддержка',
  finance: 'Финансы',
  it: 'IT',
  hr: 'HR',
  legal: 'Юристы',
  marketing: 'Маркетинг',
}

export function getStatusMeta(status: RequestStatus): StatusMeta {
  return STATUS_META[status]
}

export function getPriorityMeta(priority: RequestPriority): PriorityMeta {
  return PRIORITY_META[priority]
}

export function getCategoryLabel(category: RequestCategory): string {
  return CATEGORY_META[category]
}