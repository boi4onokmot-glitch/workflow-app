import type { RequestItem, RequestStatus, RequestPriority, ApiErrorBody } from '~/types'
import { useDebounce } from '~/composables/useDebounce'
import { fetchRequests, fetchUsers, fetchCustomers, fetchCategories } from '~/utils/api'
import { mapRequests, mapUsers, mapCustomers, mapCategories } from '~/utils/mappers'

export interface RequestListState {
  items: RequestItem[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  state: 'loading' | 'ready' | 'error'
  errorMessage: string
  errorHint: string
  statusCode: number | null
}

export function useRequestList() {
  const route = useRoute()
  const router = useRouter()

  // --- Параметры из URL ---
  const searchInput = ref(typeof route.query.search === 'string' ? route.query.search : '')
  const status = ref<RequestStatus | 'all'>((typeof route.query.status === 'string' && ['new', 'in_progress', 'on_review', 'done', 'closed', 'all'].includes(route.query.status)) ? route.query.status as RequestStatus | 'all' : 'all')
  const priority = ref<RequestPriority | 'all'>((typeof route.query.priority === 'string' && ['low', 'medium', 'high', 'critical', 'all'].includes(route.query.priority)) ? route.query.priority as RequestPriority | 'all' : 'all')
  const sortBy = ref<string>(typeof route.query.sortBy === 'string' ? route.query.sortBy : 'createdAt')
  const sortDir = ref<'asc' | 'desc'>(typeof route.query.sortDir === 'string' && ['asc', 'desc'].includes(route.query.sortDir) ? route.query.sortDir as 'asc' | 'desc' : 'desc')
  const page = ref(Math.max(1, Number(route.query.page) || 1))
  const pageSize = ref(6)
  const simulate = ref<'429' | '500' | undefined>(
    route.query.simulate === '429' || route.query.simulate === '500' ? route.query.simulate : undefined,
  )

  const debouncedSearch = useDebounce(searchInput, 400)

  // --- URL-синхронизация (пишем в router.replace, чтобы не плодить историю) ---
  function syncToUrl() {
    const query: Record<string, string> = {}
    if (debouncedSearch.value.trim()) query.search = debouncedSearch.value.trim()
    if (status.value !== 'all') query.status = status.value
    if (priority.value !== 'all') query.priority = priority.value
    if (sortBy.value !== 'createdAt') query.sortBy = sortBy.value
    if (sortDir.value !== 'desc') query.sortDir = sortDir.value
    if (page.value > 1) query.page = String(page.value)
    if (simulate.value) query.simulate = simulate.value
    void router.replace({ query })
  }

  watch([debouncedSearch, status, priority, sortBy, sortDir, simulate], () => {
    page.value = 1
    syncToUrl()
  })

  watch(page, () => {
    syncToUrl()
  })

  // --- Данные через useAsyncData (с -канцемой) ---
  const { data, pending, error, refresh, status: fetchStatus } = useAsyncData(
    'requests-list',
    async () => {
      const [list, usersApi, customersApi, categoriesApi] = await Promise.all([
        fetchRequests({
          query: {
            search: debouncedSearch.value.trim() || undefined,
            status: status.value,
            priority: priority.value,
            sortBy: sortBy.value as 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'status' | 'title',
            sortDir: sortDir.value,
            page: page.value,
            pageSize: pageSize.value,
            simulate: simulate.value,
          },
        }),
        fetchUsers(),
        fetchCustomers(),
        fetchCategories(),
      ])
      const mapped = mapRequests(list.items, {
        users: mapUsers(usersApi),
        customers: mapCustomers(customersApi),
        categories: mapCategories(categoriesApi),
      })
      return {
        items: mapped,
        total: list.total,
        page: list.page,
        pageSize: list.pageSize,
        totalPages: list.totalPages,
      }
    },
    {
      watch: [debouncedSearch, status, priority, sortBy, sortDir, page, simulate],
      server: true,
    },
  )

  const state = computed<RequestListState['state']>(() => {
    if (pending.value) return 'loading'
    if (error.value) return 'error'
    return 'ready'
  })

  const errorMessage = computed(() => {
    if (!error.value) return ''
    const body = (error.value.data ?? error.value) as ApiErrorBody | null
    if (body?.message) return body.message
    return 'Не удалось загрузить заявки. Проверьте соединение и попробуйте снова.'
  })

  const errorHint = computed(() => {
    const body = (error.value?.data ?? error.value) as ApiErrorBody | null
    return body?.hint ?? ''
  })

  const statusCode = computed(() => {
    const body = (error.value?.data ?? error.value) as ApiErrorBody | null
    if (typeof body?.statusCode === 'number') return body.statusCode
    return null
  })

  const items = computed<RequestItem[]>(() => data.value?.items ?? [])
  const total = computed(() => data.value?.total ?? 0)
  const totalPages = computed(() => data.value?.totalPages ?? 1)
  const hasItems = computed(() => items.value.length > 0)

  function retry() {
    void refresh()
  }

  function resetFilters() {
    searchInput.value = ''
    status.value = 'all'
    priority.value = 'all'
    sortBy.value = 'createdAt'
    sortDir.value = 'desc'
    page.value = 1
    syncToUrl()
  }

  return {
    searchInput,
    status,
    priority,
    sortBy,
    sortDir,
    page,
    pageSize,
    simulate,
    state,
    errorMessage,
    errorHint,
    statusCode,
    items,
    total,
    totalPages,
    hasItems,
    retry,
    resetFilters,
    fetchStatus,
  }
}