<script setup lang="ts">
import { useAppAuth } from '~/composables/useAppAuth'

const { isAuthenticated, user } = useAppAuth()

interface NavItem {
  label: string
  to: string
  icon: string
}

const items: NavItem[] = [
  { label: 'Дашборд', to: '/dashboard', icon: '▦' },
  { label: 'Заявки', to: '/requests', icon: '☰' },
  { label: 'Профиль', to: '/profile', icon: '◉' },
]
</script>

<template>
  <aside class="sidebar">
    <NuxtLink to="/" class="sidebar__brand" aria-label="WorkFlow — на главную">
      <span class="sidebar__logo" aria-hidden="true">✓</span>
      <span class="sidebar__name">WorkFlow</span>
    </NuxtLink>

    <nav class="sidebar__nav" aria-label="Основная навигация">
      <NuxtLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="sidebar__link"
        active-class="sidebar__link--active"
        exact-active-class="sidebar__link--active"
      >
        <span class="sidebar__link-icon" aria-hidden="true">{{ item.icon }}</span>
        {{ item.label }}
      </NuxtLink>

      <NuxtLink
        v-if="isAuthenticated"
        to="/profile"
        class="sidebar__link"
        active-class="sidebar__link--active"
        exact-active-class="sidebar__link--active"
      >
        <span class="sidebar__link-icon" aria-hidden="true">◉</span>
        Профиль
      </NuxtLink>
    </nav>

    <div class="sidebar__user">
      <BaseAvatar :name="user?.name ?? 'Гость'" size="md" tone="blue" />
      <div class="sidebar__user-info">
        <span class="sidebar__user-name">{{ user?.name ?? 'Гость' }}</span>
        <span class="sidebar__user-role">{{ user?.role ?? 'Не авторизован' }}</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: var(--wf-sidebar-w);
  min-height: 100%;
  padding: 20px 16px;
  background: var(--wf-surface);
  border-right: 1px solid var(--wf-border);
}

.sidebar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--wf-text);
  text-decoration: none;
}

.sidebar__brand:hover {
  color: var(--wf-text);
}

.sidebar__logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--wf-radius-md);
  background: var(--wf-primary);
  color: #fff;
  font-weight: 700;
}

.sidebar__name {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--wf-radius-md);
  color: var(--wf-text-secondary);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.sidebar__link:hover {
  background: var(--wf-surface-2);
  color: var(--wf-text);
}

.sidebar__link:focus-visible {
  box-shadow: var(--wf-focus-ring);
}

.sidebar__link--active {
  background: var(--wf-primary-soft);
  color: var(--wf-primary);
  font-weight: 600;
}

.sidebar__link-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  font-size: 13px;
}

.sidebar__user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding: 12px;
  background: var(--wf-surface-2);
  border-radius: var(--wf-radius-md);
}

.sidebar__user-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sidebar__user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--wf-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar__user-role {
  font-size: 12px;
  color: var(--wf-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (max-width: 900px) {
  .sidebar {
    width: 100%;
    min-height: 0;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    padding: 12px 16px;
    border-right: none;
    border-bottom: 1px solid var(--wf-border);
    overflow-x: auto;
  }

  .sidebar__brand {
    flex-shrink: 0;
  }

  .sidebar__nav {
    flex-direction: row;
    gap: 8px;
    flex: 1;
    overflow-x: auto;
  }

  .sidebar__link {
    padding: 8px 10px;
    font-size: 13px;
    white-space: nowrap;
  }

  .sidebar__user {
    margin-top: 0;
    flex-shrink: 0;
    padding: 8px 10px;
  }
}

@media (max-width: 560px) {
  .sidebar__user {
    display: none;
  }

  .sidebar__name {
    display: none;
  }

  .sidebar__brand {
    gap: 4px;
  }
}
</style>