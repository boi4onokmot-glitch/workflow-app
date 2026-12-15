<script setup lang="ts">
import { useAppAuth } from '~/composables/useAppAuth'
import { useAppModal } from '~/composables/useAppModal'

const { isAuthenticated, user, logout } = useAppAuth()
const modal = useAppModal()

const headerMenuOpen = ref(false)
const userMenuOpen = ref(false)

const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Дашборд', to: '/dashboard' },
  { label: 'Заявки', to: '/requests' },
  { label: 'Профиль', to: '/profile' },
]

const userMenuItems = computed(() => [
  { key: 'profile', label: 'Профиль', to: '/profile', icon: '◉' },
  { key: 'logout', label: 'Выйти', icon: '↩', danger: true, onClick: () => logout() },
])

function onLogoutConfirm() {
  logout()
  modal.close()
  navigateTo('/')
}
</script>

<template>
  <header class="app-header">
    <NuxtLink to="/" class="app-header__brand" aria-label="WorkFlow — на главную">
      <span class="app-header__logo" aria-hidden="true">✓</span>
      <span class="app-header__name">WorkFlow</span>
    </NuxtLink>

    <nav class="app-header__nav" aria-label="Основная навигация">
      <NuxtLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="app-header__nav-link"
        active-class="app-header__nav-link--active"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="app-header__actions">
      <template v-if="isAuthenticated">
        <button
          type="button"
          class="app-header__avatar-btn"
          aria-label="Меню пользователя"
          aria-haspopup="menu"
          :aria-expanded="userMenuOpen"
          @click="userMenuOpen = !userMenuOpen"
        >
          <BaseAvatar :name="user?.name ?? 'Гость'" size="sm" tone="blue" />
        </button>
      </template>
      <template v-else>
        <BaseButton size="sm" variant="secondary" to="/login">Войти</BaseButton>
      </template>

      <button
        type="button"
        class="app-header__burger"
        aria-label="Открыть меню"
        aria-haspopup="true"
        :aria-expanded="headerMenuOpen"
        @click="headerMenuOpen = !headerMenuOpen"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <BaseMenu
      :open="headerMenuOpen"
      align="right"
      :items="navItems.map((item) => ({ key: item.to, label: item.label, to: item.to }))"
      @close="headerMenuOpen = false"
    />

    <BaseMenu
      :open="userMenuOpen"
      align="right"
      :items="userMenuItems"
      @close="userMenuOpen = false"
    />

    <BaseModal :open="modal.isOpen.value" title="Выход из системы" @close="modal.close()">
      <p class="logout-text">Вы уверены, что хотите выйти из учётной записи?</p>
      <template #footer>
        <BaseButton variant="secondary" @click="modal.close()">Отмена</BaseButton>
        <BaseButton variant="danger" @click="onLogoutConfirm">Выйти</BaseButton>
      </template>
    </BaseModal>
  </header>
</template>

<script lang="ts">
export default {
  name: 'AppHeader',
}
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 20px;
  height: var(--wf-header-h);
  padding: 0 20px;
  background: var(--wf-surface);
  border-bottom: 1px solid var(--wf-border);
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--wf-text);
  text-decoration: none;
  flex-shrink: 0;
}

.app-header__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--wf-radius-md);
  background: var(--wf-primary);
  color: #fff;
  font-weight: 700;
}

.app-header__name {
  font-size: 16px;
  font-weight: 700;
}

.app-header__nav {
  display: flex;
  gap: 4px;
  flex: 1;
  min-width: 0;
}

.app-header__nav-link {
  padding: 8px 12px;
  border-radius: var(--wf-radius-md);
  color: var(--wf-text-secondary);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.app-header__nav-link:hover {
  background: var(--wf-surface-2);
  color: var(--wf-text);
}

.app-header__nav-link--active {
  background: var(--wf-primary-soft);
  color: var(--wf-primary);
  font-weight: 600;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.app-header__avatar-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  border: none;
  border-radius: var(--wf-radius-full);
  background: transparent;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.app-header__avatar-btn:hover {
  background: var(--wf-surface-2);
}

.app-header__burger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-md);
  background: var(--wf-surface);
  color: var(--wf-text);
  cursor: pointer;
}

.app-header__burger:hover {
  background: var(--wf-surface-2);
}

.logout-text {
  font-size: 14px;
  color: var(--wf-text-secondary);
}

@media (max-width: 900px) {
  .app-header__nav {
    display: none;
  }

  .app-header__burger {
    display: inline-flex;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding: 0 12px;
  }

  .app-header__name {
    display: none;
  }
}
</style>