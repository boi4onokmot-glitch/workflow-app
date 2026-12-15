import type { H3Event } from 'h3'

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function getSimulateParam(event: H3Event): '429' | '500' | null {
  const simulate = getQuery(event).simulate
  if (simulate === '429' || simulate === '500') return simulate
  return null
}

export function throwSimulatedError(event: H3Event): void {
  const simulate = getSimulateParam(event)
  if (simulate === '429') {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
      message: 'Слишком много запросов. Подождите немного и попробуйте снова.',
      data: { hint: 'Повторите запрос через несколько секунд' },
    })
  }
  if (simulate === '500') {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Внутренняя ошибка сервера. Мы уже разбираемся.',
      data: { hint: 'Попробуйте повторить запрос чуть позже' },
    })
  }
}