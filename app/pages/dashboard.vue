<script setup lang="ts">
import { fetchRequests, fetchUsers, fetchCustomers, fetchCategories } from '~/utils/api'
import { mapUsers, mapCustomers, mapCategories, mapRequests } from '~/utils/mappers'
import type { RequestStatus } from '~/types'

definePageMeta({
  title: 'Дашборд',
})

// Загрузка полного набора заявок для статистики (без пагинации, pageSize=50)
const { data, pending, error, refresh } = useAsyncData(
  'dashboard-data',
  async () => {
    const [list, usersApi, customersApi, categoriesApi] = await Promise.all([
      fetchRequests({ query: { pageSize: 50, sortBy: 'createdAt', sortDir: 'desc' } }),
      fetchUsers(),
      fetchCustomers(),
      fetchCategories(),
    ])
    return mapRequests(list.items, {
      users: mapUsers(usersApi),
      customers: mapCustomers(customersApi),
      categories: mapCategories(categoriesApi),
    })
  },
  {
    server: true,
  },
)

const items = computed(() => data.value ?? [])
const total = computed(() => items.value.length)

const countsByStatus = computed<Record<RequestStatus, number>>(() => {
  const base: Record<RequestStatus, number> = { new: 0, in_progress: 0, on_review: 0, done: 0, closed: 0 }
  for (const item of items.value) base[item.status] += 1
  return base
})

const countsByPriority = computed<Record<string, number>>(() => {
  const base: Record<string, number> = { low: 0, medium: 0, high: 0, critical: 0 }
  for (const item of items.value) base[item.priority] += 1
  return base
})

const stats = computed(() => [
  { status: 'new' as const, count: countsByStatus.value.new },
  { status: 'in_progress' as const, count: countsByStatus.value.in_progress },
  { status: 'on_review' as const, count: countsByStatus.value.on_review },
  { status: 'done' as const, count: countsByStatus.value.done },
  { status: 'closed' as const, count: countsByStatus.value.closed },
])

const criticalCount = computed(() => countsByPriority.value.critical ?? 0)
const highCount = computed(() => countsByPriority.value.high ?? 0)

const recent = computed(() => [...items.value].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5))

const state = computed<'loading' | 'ready' | 'error'>(() => {
  if (pending.value) return 'loading'
  if (error.value) return 'error'
  return 'ready'
})

const errorMessage = computed(() => {
  if (!error.value) return ''
  const body = error.value?.data as { message?: string } | undefined
  if (body?.message) return body.message
  return 'Не удалось загрузить данные дашборда. Попробуйте ещё раз.'
})

function retry() {
  void refresh()
}
</script>

<template>
  <section class="dashboard">
    <header class="page-head">
      <div>
        <h1 class="page-head__title">Дашборд</h1>
        <p class="page-head__subtitle">Обзор всех заявок системы</p>
      </div>
      <BaseButton to="/requests" variant="primary">Все заявки</BaseButton>
    </header>

    <StateLoading v-if="state === 'loading'" label="Загружаем дашборд…" />

    <StateError v-else-if="state === 'error'" :description="errorMessage || undefined" @retry="retry" />

    <template v-else>
      <div class="dashboard__grid">
        <RequestStats :stats="stats" :total="total" class="dashboard__stats" />

        <div class="dashboard__side">
          <div class="panel">
            <h2 class="panel__title">По приоритетам</h2>
            <div class="priority-list">
              <div class="priority-row">
                <span class="priority-row__label">Критический</span>
                <div class="priority-row__track"><div class="priority-row__fill priority-row__fill--red" :style="{ width: `${total ? (criticalCount / total) * 100 : 0}%` }" /></div>
                <span class="priority-row__count">{{ criticalCount }}</span>
              </div>
              <div class="priority-row">
                <span class="priority-row__label">Высокий</span>
                <div class="priority-row__track"><div class="priority-row__fill priority-row__fill--amber" :style="{ width: `${total ? (highCount / total) * 100 : 0}%` }" /></div>
                <span class="priority-row__count">{{ highCount }}</span>
              </div>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel__title">Последние заявки</h2>
            <ul class="recent-list">
              <li v-for="request in recent" :key="request.id">
                <NuxtLink :to="`/requests/${request.id}`" class="recent-item">
                  <div class="recent-item__info">
                    <span class="recent-item__number">{{ request.number }}</span>
                    <span class="recent-item__title">{{ request.title }}</span>
                  </div>
                  <div class="recent-item__meta">
                    <RequestPriorityBadge :priority="request.priority" />
                    <RequestStatusBadge :status="request.status" />
                  </div>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;
}

.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.page-head__title {
  font-size: 24px;
  color: var(--wf-text);
}

.page-head__subtitle {
  font-size: 14px;
  color: var(--wf-text-secondary);
  margin-top: 2px;
}

.dashboard__grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

@media (max-width: 960px) {
  .dashboard__grid {
    grid-template-columns: 1fr;
  }
}

.dashboard__stats {
  grid-column: 1 / -1;
}

.dashboard__side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.panel {
  padding: 18px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
}

.panel__title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 14px;
}

.priority-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.priority-row {
  display: grid;
  grid-template-columns: 90px 1fr 28px;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.priority-row__label {
  color: var(--wf-text-secondary);
}

.priority-row__track {
  height: 8px;
  border-radius: var(--wf-radius-full);
  background: var(--wf-surface-2);
  overflow: hidden;
}

.priority-row__fill {
  height: 100%;
  border-radius: var(--wf-radius-full);
  transition: width 0.4s ease;
}

.priority-row__fill--red {
  background: var(--wf-red);
}

.priority-row__fill--amber {
  background: var(--wf-amber);
}

.priority-row__count {
  text-align: right;
  font-weight: 600;
}

.recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.recent-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--wf-border);
  color: var(--wf-text);
}

.recent-item:last-child {
  border-bottom: none;
}

.recent-item:hover {
  color: var(--wf-primary);
}

.recent-item__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.recent-item__number {
  font-size: 11px;
  font-weight: 700;
  color: var(--wf-text-muted);
}

.recent-item__title {
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recent-item__meta {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
</style>