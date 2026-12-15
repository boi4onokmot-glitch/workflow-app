import { readonly, ref } from 'vue'

const modalOpen = ref(false)

export function useAppModal() {
  const open = (): void => {
    modalOpen.value = true
  }

  const close = (): void => {
    modalOpen.value = false
  }

  const toggle = (): void => {
    modalOpen.value = !modalOpen.value
  }

  return {
    isOpen: readonly(modalOpen),
    open,
    close,
    toggle,
  }
}