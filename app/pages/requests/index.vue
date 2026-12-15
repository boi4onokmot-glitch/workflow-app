<script setup lang="ts">
import { useRequestList } from '~/composables/useRequestList'
import { pluralize } from '~/utils/format'

definePageMeta({
  title: 'Заявки',
})

const {
  searchInput,
  status,
  priority,
  sortBy,
  sortDir,
  page,
  pageSize,
  simulate,
  state,
  errorMessage,
  errorHint,
  statusCode,
  items,
  total,
  totalPages,
  retry,
  resetFilters,
} = useRequestList()

const isTableView = ref(false)

const shown = computed(() => {
  const count = total.value
  return `${count} ${pluralize(count, ['заявка', 'заявки', 'заявок'])}`
})

const isLoading = computed(() => state.value === 'loading')

const noResults = computed(() => state.value === 'ready' && items.value.length === 0)

function simulateError(kind: '429' | '500' | undefined) {
  simulate.value = kind
}
</script>

<template>
  <section class="requests-page">
    <header class="page-head">
      <div>
        <h1 class="page-head__title">Заявки</h1>
        <p class="page-head__subtitle">Все заявки системы · {{ shown }}</p>
      </div>
      <BaseButton to="/requests" variant="primary">Создать заявку</BaseButton>
    </header>

    <RequestFiltersBar
      :search="searchInput"
      :status="status"
      :priority="priority"
      :sort-by="sortBy"
      :sort-dir="sortDir"
      :total="total"
      :disabled="isLoading"
      @update:search="searchInput = $event"
      @update:status="status = $event"
      @update:priority="priority = $event"
      @update:sort-by="sortBy = $event"
      @update:sort-dir="sortDir = $event"
      @reset="resetFilters"
    />

    <div class="requests-page__view-toggle" role="group" aria-label="Переключение вида списка">
      <BaseButton size="sm" variant="secondary" :disabled="!isTableView" @click="isTableView = false">Карточки</BaseButton>
      <BaseButton size="sm" variant="secondary" :disabled="isTableView" @click="isTableView = true">Таблица</BaseButton>
    </div>

    <div class="requests-page__simulate" role="group" aria-label="Проверка состояний API">
      <span class="requests-page__simulate-label">Тест ошибок:</span>
      <BaseButton size="sm" variant="secondary" :disabled="simulate === '429'" @click="simulateError('429')">HTTP 429</BaseButton>
      <BaseButton size="sm" variant="secondary" :disabled="simulate === '500'" @click="simulateError('500')">HTTP 500</BaseButton>
      <BaseButton size="sm" variant="ghost" :disabled="!simulate" @click="simulateError(undefined)">Сбросить</BaseButton>
    </div>

    <StateSkeleton v-if="state === 'loading'" :rows="6" :variant="isTableView ? 'row' : 'card'" />

    <StateError
      v-else-if="state === 'error'"
      :description="errorMessage || undefined"
      :hint="errorHint || undefined"
      :status-code="statusCode"
      retry-label="Повторить запрос"
      @retry="retry"
    />

    <template v-else>
      <StateEmpty
        v-if="noResults"
        title="Заявки не найдены"
        description="По выбранным параметрам ничего не найдено. Попробуйте изменить фильтры или очистить поиск."
      >
        <template #action>
          <BaseButton size="sm" variant="secondary" @click="resetFilters">Сбросить фильтры</BaseButton>
        </template>
      </StateEmpty>

      <div v-else-if="isTableView" class="requests-page__table">
        <RequestRow v-for="request in items" :key="request.id" :request="request" />
      </div>

      <div v-else class="requests-page__grid">
        <RequestCard v-for="request in items" :key="request.id" :request="request" />
      </div>

      <Pagination
        v-model:page="page"
        :total-pages="totalPages"
        :total="total"
        :page-size="pageSize"
        :disabled="isLoading"
      />
    </template>
  </section>
</template>

<style scoped>
.requests-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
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

.requests-page__view-toggle {
  display: inline-flex;
  gap: 8px;
}

.requests-page__view-toggle :deep(.base-button--disabled) {
  opacity: 1;
  background: var(--wf-primary-soft);
  color: var(--wf-primary);
  border-color: transparent;
  cursor: default;
}

.requests-page__simulate {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 12px;
  background: var(--wf-surface-2);
  border: 1px dashed var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
}

.requests-page__simulate-label {
  font-size: 12px;
  color: var(--wf-text-muted);
}

.requests-page__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

@media (max-width: 640px) {
  .requests-page__grid {
    grid-template-columns: 1fr;
  }
}
</style>