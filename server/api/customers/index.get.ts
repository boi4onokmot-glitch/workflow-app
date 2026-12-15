import { customers } from '../../../shared/data/customers'
import { delay, throwSimulatedError } from '../../utils/helpers'

export default defineEventHandler(async (event) => {
  throwSimulatedError(event)
  await delay(400)
  return customers
})