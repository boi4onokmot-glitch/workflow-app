import { readonly, ref } from 'vue'
import { fetchUsers } from '~/utils/api'
import { mapUsers } from '~/utils/mappers'
import type { User } from '~/types'

const isAuthenticated = ref(false)
const user = ref<User | null>(null)
const loading = ref(false)

export function useAppAuth() {
  const loadUser = async (): Promise<void> => {
    if (user.value) return
    loading.value = true
    try {
      const data = mapUsers(await fetchUsers())
      user.value = data[0] ?? null
    } catch {
      user.value = null
    } finally {
      loading.value = false
    }
  }

  void loadUser()

  const login = (email: string): void => {
    if (user.value) {
      user.value = { ...user.value, email }
    }
    isAuthenticated.value = true
  }

  const logout = (): void => {
    isAuthenticated.value = false
  }

  return {
    isAuthenticated: readonly(isAuthenticated),
    user: readonly(user),
    loading: readonly(loading),
    login,
    logout,
  }
}