import type { RequestItem, ApiErrorBody } from '~/types'
import { fetchRequestById, fetchUsers, fetchCustomers, fetchCategories } from '~/utils/api'
import { mapRequest, mapUsers, mapCustomers, mapCategories } from '~/utils/mappers'

export function useRequestDetail(id: string) {
  const { data, pending, error, refresh } = useAsyncData(
    `request-detail-${id}`,
    async () => {
      const [apiRequest, usersApi, customersApi, categoriesApi] = await Promise.all([
        fetchRequestById(id),
        fetchUsers(),
        fetchCustomers(),
        fetchCategories(),
      ])
      return mapRequest(apiRequest, {
        users: mapUsers(usersApi),
        customers: mapCustomers(customersApi),
        categories: mapCategories(categoriesApi),
      })
    },
    {
      server: true,
      watch: [id],
    },
  )

  const state = computed<'loading' | 'ready' | 'error'>(() => {
    if (pending.value) return 'loading'
    if (error.value) return 'error'
    return 'ready'
  })

  const request = computed<RequestItem | null>(() => data.value ?? null)
  const notFound = computed(() => {
    const body = (error.value?.data ?? error.value) as ApiErrorBody | null
    return error.value !== null && body?.statusCode === 404
  })

  const errorMessage = computed(() => {
    if (!error.value) return ''
    const body = (error.value.data ?? error.value) as ApiErrorBody | null
    if (body?.message) return body.message
    return 'Не удалось загрузить заявку. Проверьте соединение и попробуйте снова.'
  })

  const statusCode = computed(() => {
    const body = (error.value?.data ?? error.value) as ApiErrorBody | null
    return typeof body?.statusCode === 'number' ? body.statusCode : null
  })

  function retry() {
    void refresh()
  }

  return {
    state,
    request,
    notFound,
    errorMessage,
    statusCode,
    retry,
  }
}