import { readonly, ref } from 'vue'
import { getCurrentUser } from '~/data/mock'
import type { User } from '~/types'

const isAuthenticated = ref(false)
const user = ref<User>(getCurrentUser())

export function useAppAuth() {
  const login = (email: string): void => {
    user.value = { ...user.value, email }
    isAuthenticated.value = true
  }

  const logout = (): void => {
    isAuthenticated.value = false
  }

  return {
    isAuthenticated: readonly(isAuthenticated),
    user: readonly(user),
    login,
    logout,
  }
}