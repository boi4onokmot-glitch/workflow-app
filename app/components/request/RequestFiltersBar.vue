<script setup lang="ts">
import type { RequestPriority, RequestSortBy, RequestStatus, SortDir } from '~/types'
import { REQUEST_PRIORITIES, REQUEST_STATUSES } from '~/types'
import { getPriorityMeta, getStatusMeta } from '~/utils/meta'

interface Props {
  search: string
  status: RequestStatus | 'all'
  priority: RequestPriority | 'all'
  sortBy: RequestSortBy
  sortDir: SortDir
  total: number
  countsByStatus?: Partial<Record<RequestStatus, number>>
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  countsByStatus: () => ({}),
  disabled: false,
})

const emit = defineEmits<{
  'update:search': [value: string]
  'update:status': [value: RequestStatus | 'all']
  'update:priority': [value: RequestPriority | 'all']
  'update:sortBy': [value: RequestSortBy]
  'update:sortDir': [value: SortDir]
  reset: []
}>()

const statusOptions = computed(() => [
  { value: 'all', label: `Все статусы${props.total > 0 ? ` · ${props.total}` : ''}` },
  ...REQUEST_STATUSES.map((status) => ({
    value: status,
    label: `${getStatusMeta(status).label}${props.countsByStatus[status] ? ` · ${props.countsByStatus[status]}` : ''}`,
  })),
])

const priorityOptions = computed(() => [
  { value: 'all', label: 'Все приоритеты' },
  ...REQUEST_PRIORITIES.map((priority) => ({ value: priority, label: getPriorityMeta(priority).label })),
])

const sortByOptions = computed(() => [
  { value: 'createdAt', label: 'По дате создания' },
  { value: 'updatedAt', label: 'По дате обновления' },
  { value: 'dueDate', label: 'По сроку' },
  { value: 'priority', label: 'По приоритету' },
  { value: 'status', label: 'По статусу' },
  { value: 'title', label: 'По названию' },
])

const hasActiveFilters = computed(
  () => props.status !== 'all' || props.priority !== 'all' || props.search.trim() !== '' || props.sortBy !== 'createdAt' || props.sortDir !== 'desc',
)

function onStatus(value: string) {
  emit('update:status', value as RequestStatus | 'all')
}

function onPriority(value: string) {
  emit('update:priority', value as RequestPriority | 'all')
}

function onSortBy(value: string) {
  emit('update:sortBy', value as RequestSortBy)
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
        :model-value="search"
        :disabled="disabled"
        placeholder="Поиск по номеру и названию…"
        aria-label="Поиск по заявкам"
        @update:model-value="emit('update:search', $event)"
      />
    </div>

    <div class="filters-bar__controls">
      <BaseSelect
        id="filters-status"
        :model-value="status"
        :options="statusOptions"
        :disabled="disabled"
        aria-label="Фильтр по статусу"
        @update:model-value="onStatus"
      />
      <BaseSelect
        id="filters-priority"
        :model-value="priority"
        :options="priorityOptions"
        :disabled="disabled"
        aria-label="Фильтр по приоритету"
        @update:model-value="onPriority"
      />
      <div class="filters-bar__sort">
        <BaseSelect
          id="filters-sort"
          :model-value="sortBy"
          :options="sortByOptions"
          :disabled="disabled"
          aria-label="Сортировка"
          @update:model-value="onSortBy"
        />
        <button
          type="button"
          class="filters-bar__dir"
          :disabled="disabled"
          :aria-label="sortDir === 'asc' ? 'Сортировка по возрастанию' : 'Сортировка по убыванию'"
          @click="emit('update:sortDir', sortDir === 'asc' ? 'desc' : 'asc')"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path v-if="sortDir === 'asc'" d="M8 3v10M4.5 6.5 8 3l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path v-else d="M8 13V3M4.5 9.5 8 13l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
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
  flex: 1 1 240px;
  min-width: 190px;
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
  min-width: 170px;
}

.filters-bar__sort {
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.filters-bar__sort :deep(.base-select) {
  min-width: 160px;
}

.filters-bar__dir {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border: 1px solid var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
  background: var(--wf-surface);
  color: var(--wf-text-secondary);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.filters-bar__dir:hover:not(:disabled) {
  background: var(--wf-surface-2);
  color: var(--wf-primary);
}

.filters-bar__dir:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .filters-bar__controls {
    width: 100%;
  }

  .filters-bar__controls :deep(.base-select) {
    flex: 1 1 130px;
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

  .filters-bar__sort {
    width: 100%;
  }

  .filters-bar__sort :deep(.base-select) {
    flex: 1;
  }
}
</style>