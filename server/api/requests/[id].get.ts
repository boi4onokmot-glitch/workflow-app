import type { ApiRequest } from '../../../shared/types/api'
import { findRequest } from '../../../shared/utils/requestQuery'
import { delay, throwSimulatedError } from '../../utils/helpers'

export default defineEventHandler(async (event) => {
  throwSimulatedError(event)
  await delay(500)

  const id = String(getRouterParam(event, 'id') ?? '')
  const request = findRequest(id)

  if (!request) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: 'Заявка не найдена. Возможно, она была удалена или ссылка неверна.',
    })
  }

  const body: ApiRequest = { ...request }
  return body
})