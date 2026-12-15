<script setup lang="ts">
import { useRequests } from '~/composables/useRequests'
import { pluralize } from '~/utils/format'

definePageMeta({
  title: 'Заявки',
})

const { state, errorMessage, filters, filteredItems, load, applyFilters, resetFilters, countsByStatus } = useRequests()

onMounted(() => {
  void load()
})

const isTableView = ref(false)

const shown = computed(() => {
  const count = filteredItems.value.length
  return `${count} ${pluralize(count, ['заявка', 'заявки', 'заявок'])}`
})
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

    <StateLoading v-if="state === 'loading'" label="Загружаем заявки…" />

    <StateError
      v-else-if="state === 'error'"
      :description="errorMessage || undefined"
      @retry="load"
    />

    <template v-else>
      <RequestFiltersBar
        :filters="filters"
        :counts-by-status="countsByStatus"
        @update:status="applyFilters({ status: $event })"
        @update:priority="applyFilters({ priority: $event })"
        @update:search="applyFilters({ search: $event })"
        @reset="resetFilters"
      />

      <div class="requests-page__view-toggle" role="group" aria-label="Переключение вида списка">
        <BaseButton size="sm" variant="secondary" :disabled="!isTableView" @click="isTableView = false">Карточки</BaseButton>
        <BaseButton size="sm" variant="secondary" :disabled="isTableView" @click="isTableView = true">Таблица</BaseButton>
      </div>

      <StateEmpty
        v-if="filteredItems.length === 0"
        title="Заявки не найдены"
        description="Попробуйте изменить параметры фильтрации."
      >
        <template #action>
          <BaseButton size="sm" variant="secondary" @click="resetFilters">Сбросить фильтры</BaseButton>
        </template>
      </StateEmpty>

      <div v-else-if="isTableView" class="requests-page__table">
        <RequestRow v-for="request in filteredItems" :key="request.id" :request="request" />
      </div>

      <div v-else class="requests-page__grid">
        <RequestCard v-for="request in filteredItems" :key="request.id" :request="request" />
      </div>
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