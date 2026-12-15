import { computed, ref, watch } from 'vue'
import type { RequestFilters, RequestItem, RequestStatus } from '~/types'
import { getRequestById, requests as mockRequests } from '~/data/mock'
import { REQUEST_PRIORITIES, REQUEST_STATUSES } from '~/types'

export type LoadState = 'loading' | 'ready' | 'error'

const fetchDelay = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 650))

export function useRequests() {
  const items = ref<RequestItem[]>([])
  const state = ref<LoadState>('loading')
  const errorMessage = ref('')

  const filters = ref<RequestFilters>({
    status: 'all',
    priority: 'all',
    search: '',
  })

  const load = async (): Promise<void> => {
    state.value = 'loading'
    errorMessage.value = ''
    try {
      await fetchDelay()
      items.value = [...mockRequests]
      state.value = 'ready'
    } catch {
      state.value = 'error'
      errorMessage.value = 'Не удалось загрузить заявки. Попробуйте ещё раз.'
    }
  }

  const filteredItems = computed<RequestItem[]>(() => {
    const { status, priority, search } = filters.value
    const query = search.trim().toLowerCase()
    return items.value.filter((item) => {
      if (status !== 'all' && item.status !== status) return false
      if (priority !== 'all' && item.priority !== priority) return false
      if (query && !`${item.number} ${item.title} ${item.description}`.toLowerCase().includes(query)) return false
      return true
    })
  })

  const applyFilters = (patch: Partial<RequestFilters>): void => {
    filters.value = { ...filters.value, ...patch }
  }

  const resetFilters = (): void => {
    filters.value = { status: 'all', priority: 'all', search: '' }
  }

  const getById = (id: string): RequestItem | undefined => getRequestById(id)

  const countsByStatus = computed<Record<RequestStatus, number>>(() => {
    const base: Record<RequestStatus, number> = { new: 0, in_progress: 0, on_review: 0, done: 0, closed: 0 }
    for (const item of items.value) base[item.status] += 1
    return base
  })

  const countsByPriority = computed<Record<string, number>>(() => {
    const base: Record<string, number> = { low: 0, medium: 0, high: 0, critical: 0 }
    for (const item of items.value) base[item.priority] += 1
    return base
  })

  return {
    items,
    state,
    errorMessage,
    filters,
    filteredItems,
    load,
    applyFilters,
    resetFilters,
    getById,
    countsByStatus,
    countsByPriority,
    statuses: REQUEST_STATUSES,
    priorities: REQUEST_PRIORITIES,
  }
}