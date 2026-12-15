import { users } from '../../../shared/data/users'
import { delay, throwSimulatedError } from '../../utils/helpers'

export default defineEventHandler(async (event) => {
  throwSimulatedError(event)
  await delay(400)
  return users
})