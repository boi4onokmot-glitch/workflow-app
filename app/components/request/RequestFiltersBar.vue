<script setup lang="ts">
import type { RequestFilters, RequestPriority, RequestStatus } from '~/types'
import { REQUEST_PRIORITIES, REQUEST_STATUSES } from '~/types'
import { getPriorityMeta, getStatusMeta } from '~/utils/meta'

interface Props {
  filters: RequestFilters
  countsByStatus?: Partial<Record<RequestStatus, number>>
}

const props = withDefaults(defineProps<Props>(), {
  countsByStatus: () => ({}),
})

const emit = defineEmits<{
  'update:status': [value: RequestStatus | 'all']
  'update:priority': [value: RequestPriority | 'all']
  'update:search': [value: string]
  reset: []
}>()

const statusOptions = computed(() => [
  { value: 'all', label: `Все статусы${totalCount.value > 0 ? ` · ${totalCount.value}` : ''}` },
  ...REQUEST_STATUSES.map((status) => ({
    value: status,
    label: `${getStatusMeta(status).label}${props.countsByStatus[status] ? ` · ${props.countsByStatus[status]}` : ''}`,
  })),
])

const priorityOptions = computed(() => [
  { value: 'all', label: 'Все приоритеты' },
  ...REQUEST_PRIORITIES.map((priority) => ({ value: priority, label: getPriorityMeta(priority).label })),
])

const totalCount = computed(() => Object.values(props.countsByStatus).reduce((sum, n) => sum + (n ?? 0), 0))

const hasActiveFilters = computed(() => props.filters.status !== 'all' || props.filters.priority !== 'all' || props.filters.search !== '')

function onStatus(value: string) {
  emit('update:status', value as RequestStatus | 'all')
}

function onPriority(value: string) {
  emit('update:priority', value as RequestPriority | 'all')
}
</script>

<template>
  <div class="filters-bar">
    <div class="filters-bar__search">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" class="filters-bar__search-icon">
        <circle cx="7" cy="7" r="4.75" stroke="currentColor" stroke-width="1.4" />
        <path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <BaseInput
        id="filters-search"
        type="search"
        :model-value="filters.search"
        placeholder="Поиск по номеру и названию…"
        aria-label="Поиск по заявкам"
        @update:model-value="emit('update:search', $event)"
      />
    </div>

    <div class="filters-bar__controls">
      <BaseSelect
        id="filters-status"
        :model-value="filters.status"
        :options="statusOptions"
        aria-label="Фильтр по статусу"
        @update:model-value="onStatus"
      />
      <BaseSelect
        id="filters-priority"
        :model-value="filters.priority"
        :options="priorityOptions"
        aria-label="Фильтр по приоритету"
        @update:model-value="onPriority"
      />
      <BaseButton
        v-if="hasActiveFilters"
        size="sm"
        variant="ghost"
        aria-label="Сбросить фильтры"
        @click="emit('reset')"
      >
        Сбросить
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
.filters-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  padding: 14px 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
}

.filters-bar__search {
  position: relative;
  flex: 1 1 260px;
  min-width: 200px;
}

.filters-bar__search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--wf-text-muted);
  pointer-events: none;
  z-index: 1;
}

.filters-bar__search :deep(.base-input) {
  padding-left: 34px;
}

.filters-bar__controls {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-wrap: wrap;
}

.filters-bar__controls :deep(.base-select) {
  min-width: 190px;
}

@media (max-width: 640px) {
  .filters-bar__controls {
    width: 100%;
  }

  .filters-bar__controls :deep(.base-select) {
    flex: 1 1 140px;
    min-width: 0;
  }
}

@media (max-width: 480px) {
  .filters-bar__controls {
    flex-direction: column;
    align-items: stretch;
  }

  .filters-bar__controls :deep(.base-select) {
    width: 100%;
    flex: none;
  }
}
</style>