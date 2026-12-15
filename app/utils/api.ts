import type {
  ApiCategory,
  ApiCustomer,
  ApiRequest,
  ApiRequestListQuery,
  ApiRequestListResponse,
  ApiUser,
} from '~/types'
import { queryRequests, findRequest } from '~~/shared/utils/requestQuery'
import { users } from '~~/shared/data/users'
import { customers } from '~~/shared/data/customers'
import { categories } from '~~/shared/data/categories'

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const STATIC_KEYS = ['static', 'github-pages'] as const
type StaticKey = typeof STATIC_KEYS[number]

function isStaticMode(): boolean {
  try {
    const config = useRuntimeConfig() as unknown as { public?: { apiMode?: unknown } }
    const mode = config?.public?.apiMode
    if (typeof mode === 'string' && (STATIC_KEYS as readonly string[]).includes(mode)) return true
  } catch {
    // на клиенте без Nuxt context считаем режим server
  }
  return false
}

export interface RequestListOptions {
  query: ApiRequestListQuery
}

export async function fetchRequests(options: RequestListOptions): Promise<ApiRequestListResponse> {
  if (isStaticMode()) {
    await delay(650)
    return queryRequests(options.query)
  }
  const res = await $fetch<ApiRequestListResponse>('/api/requests', { query: options.query as Record<string, unknown> })
  return res
}

export async function fetchRequestById(id: string): Promise<ApiRequest> {
  if (isStaticMode()) {
    await delay(550)
    const found = findRequest(id)
    if (!found) {
      const err = new Error('Заявка не найдена') as Error & { statusCode?: number }
      err.statusCode = 404
      throw err
    }
    return found
  }
  return await $fetch<ApiRequest>(`/api/requests/${encodeURIComponent(id)}`)
}

export async function fetchUsers(): Promise<ApiUser[]> {
  if (isStaticMode()) {
    await delay(300)
    return users
  }
  return await $fetch<ApiUser[]>('/api/users')
}

export async function fetchCustomers(): Promise<ApiCustomer[]> {
  if (isStaticMode()) {
    await delay(350)
    return customers
  }
  return await $fetch<ApiCustomer[]>('/api/customers')
}

export async function fetchCategories(): Promise<ApiCategory[]> {
  if (isStaticMode()) {
    await delay(300)
    return categories
  }
  return await $fetch<ApiCategory[]>('/api/categories')
}