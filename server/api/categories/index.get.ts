import { categories } from '../../../shared/data/categories'
import { delay, throwSimulatedError } from '../../utils/helpers'

export default defineEventHandler(async (event) => {
  throwSimulatedError(event)
  await delay(300)
  return categories
})