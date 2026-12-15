import type { ApiRequestListResponse, ApiRequestListQuery } from '../../../shared/types/api'
import { queryRequests } from '../../../shared/utils/requestQuery'
import { delay, throwSimulatedError } from '../../utils/helpers'

export default defineEventHandler(async (event) => {
  throwSimulatedError(event)
  await delay(600)

  const query = getQuery(event)
  const listQuery: ApiRequestListQuery = {
    search: typeof query.search === 'string' ? query.search : undefined,
    status: query.status && query.status !== 'all' ? query.status as ApiRequestListQuery['status'] : 'all',
    priority: query.priority && query.priority !== 'all' ? query.priority as ApiRequestListQuery['priority'] : 'all',
    sortBy: (typeof query.sortBy === 'string' ? query.sortBy : 'createdAt') as ApiRequestListQuery['sortBy'],
    sortDir: (typeof query.sortDir === 'string' ? query.sortDir : 'desc') as ApiRequestListQuery['sortDir'],
    page: query.page ? Number(query.page) : 1,
    pageSize: query.pageSize ? Number(query.pageSize) : 6,
  }

  const body: ApiRequestListResponse = queryRequests(listQuery)
  return body
})