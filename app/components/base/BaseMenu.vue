<script setup lang="ts">
interface MenuItem {
  key: string
  label: string
  href?: string
  to?: string
  icon?: string
  danger?: boolean
  onClick?: () => void
}

interface Props {
  items: MenuItem[]
  open: boolean
  align?: 'left' | 'right'
  labelledBy?: string
  closeOnSelect?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  align: 'right',
  labelledBy: undefined,
  closeOnSelect: true,
})

const emit = defineEmits<{ close: [] }>()

const menuRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
let previouslyFocused: HTMLElement | null = null

function onKeydown(event: KeyboardEvent) {
  const count = props.items.length
  if (count === 0) return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowRight':
      event.preventDefault()
      activeIndex.value = (activeIndex.value + 1) % count
      focusActive()
      break
    case 'ArrowUp':
    case 'ArrowLeft':
      event.preventDefault()
      activeIndex.value = (activeIndex.value - 1 + count) % count
      focusActive()
      break
    case 'Home':
      event.preventDefault()
      activeIndex.value = 0
      focusActive()
      break
    case 'End':
      event.preventDefault()
      activeIndex.value = count - 1
      focusActive()
      break
    case 'Escape':
      event.preventDefault()
      emit('close')
      break
    case 'Tab':
      emit('close')
      break
  }
}

function focusActive() {
  const items = menuRef.value?.querySelectorAll<HTMLElement>('[data-menu-item]')
  if (items && items[activeIndex.value]) {
    items[activeIndex.value].focus()
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      previouslyFocused = document.activeElement as HTMLElement | null
      nextTick(() => {
        activeIndex.value = 0
        focusActive()
      })
    } else {
      previouslyFocused?.focus()
    }
  },
)

function select(item: MenuItem) {
  item.onClick?.()
  if (props.closeOnSelect) emit('close')
}

onBeforeUnmount(() => {
  if (previouslyFocused) previouslyFocused.focus()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        class="menu-backdrop"
        role="presentation"
        @mousedown.self="emit('close')"
      >
        <div
          ref="menuRef"
          class="menu"
          :class="{ 'menu--right': align === 'right', 'menu--left': align === 'left' }"
          role="menu"
          :aria-label="labelledBy || 'Меню'"
          @keydown="onKeydown"
          @mouseenter="(event: Event) => {
            const el = (event.target as HTMLElement).closest('[data-menu-item]')
            const index = el ? Array.from(menuRef.value?.querySelectorAll('[data-menu-item]') ?? []).indexOf(el) : -1
            if (index >= 0) activeIndex.value = index
          }"
        >
          <template v-for="(item, index) in items" :key="item.key">
            <button
              v-if="item.onClick || (!item.to && !item.href)"
              type="button"
              class="menu-item"
              :class="{ 'menu-item--danger': item.danger }"
              role="menuitem"
              data-menu-item
              @click="select(item)"
            >
              <span v-if="item.icon" class="menu-item__icon" aria-hidden="true">{{ item.icon }}</span>
              {{ item.label }}
            </button>
            <NuxtLink
              v-else-if="item.to"
              :to="item.to"
              class="menu-item"
              :class="{ 'menu-item--danger': item.danger }"
              role="menuitem"
              data-menu-item
              @click="select(item)"
            >
              <span v-if="item.icon" class="menu-item__icon" aria-hidden="true">{{ item.icon }}</span>
              {{ item.label }}
            </NuxtLink>
            <a
              v-else
              :href="item.href"
              class="menu-item"
              :class="{ 'menu-item--danger': item.danger }"
              role="menuitem"
              data-menu-item
              @click="select(item)"
            >
              <span v-if="item.icon" class="menu-item__icon" aria-hidden="true">{{ item.icon }}</span>
              {{ item.label }}
            </a>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts">
export default {
  name: 'BaseMenu',
}
</script>

<style scoped>
.menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 900;
}

.menu {
  position: fixed;
  top: 56px;
  right: 16px;
  display: flex;
  flex-direction: column;
  min-width: 200px;
  padding: 6px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-md);
  box-shadow: var(--wf-shadow-md);
  z-index: 901;
}

.menu--left {
  right: auto;
  left: 16px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: var(--wf-radius-sm);
  background: transparent;
  color: var(--wf-text);
  font-size: 14px;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.menu-item:hover,
.menu-item:focus-visible {
  background: var(--wf-surface-2);
  color: var(--wf-primary);
}

.menu-item--danger {
  color: var(--wf-red);
}

.menu-item--danger:hover,
.menu-item--danger:focus-visible {
  background: var(--wf-red-soft);
  color: var(--wf-red);
}

.menu-item__icon {
  width: 18px;
  text-align: center;
  font-size: 14px;
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>