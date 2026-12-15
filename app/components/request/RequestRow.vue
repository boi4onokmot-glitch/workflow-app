<script setup lang="ts">
import type { RequestItem } from '~/types'
import { formatDate, formatRelativeTime } from '~/utils/format'
import { getCategoryLabel } from '~/utils/meta'

const props = defineProps<{ request: RequestItem }>()

const href = computed(() => `/requests/${props.request.id}`)

const title = computed(() => props.request.title || 'Без названия')
const number = computed(() => props.request.number || props.request.id || '—')
const customerName = computed(() => props.request.customer?.name || 'Не указан')
const updatedAt = computed(() => props.request.updatedAt || props.request.createdAt || '')
const categoryLabel = computed(() => {
  if (!props.request.category) return 'Без категории'
  return getCategoryLabel(props.request.category)
})
</script>

<template>
  <NuxtLink :to="href" class="request-row" :aria-label="`Открыть заявку ${number} — ${title}`">
    <div class="request-row__main">
      <span class="request-row__number">{{ number }}</span>
      <h3 class="request-row__title">{{ title }}</h3>
      <span class="request-row__author">{{ customerName }}</span>
    </div>

    <div class="request-row__badges">
      <RequestPriorityBadge :priority="request.priority" />
      <RequestStatusBadge :status="request.status" />
      <RequestCategoryBadge :label="categoryLabel" />
    </div>

    <div class="request-row__dates">
      <span>
        Создана: {{ formatDate(request.createdAt) }}
      </span>
      <span v-if="updatedAt">
        Обновлена: {{ formatRelativeTime(updatedAt) }}
      </span>
      <span class="request-row__due">
        Срок: {{ formatDate(request.dueDate) }}
      </span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.request-row {
  display: grid;
  grid-template-columns: minmax(220px, 1.6fr) minmax(260px, 1fr) minmax(180px, 0.9fr);
  align-items: center;
  gap: 16px;
  padding: 14px 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-bottom: none;
  color: var(--wf-text);
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.request-row:first-child {
  border-radius: var(--wf-radius-lg) var(--wf-radius-lg) 0 0;
}

.request-row:last-child {
  border-bottom: 1px solid var(--wf-border);
  border-radius: 0 0 var(--wf-radius-lg) var(--wf-radius-lg);
}

.request-row:hover {
  background: var(--wf-surface-2);
  border-color: var(--wf-border-strong);
}

.request-row:focus-visible {
  outline: none;
  box-shadow: var(--wf-focus-ring);
}

.request-row__main {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.request-row__number {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--wf-text-muted);
}

.request-row__title {
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-row__author {
  font-size: 12px;
  color: var(--wf-text-muted);
}

.request-row__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.request-row__dates {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 12px;
  color: var(--wf-text-secondary);
}

.request-row__due {
  color: var(--wf-text-muted);
}

@media (max-width: 900px) {
  .request-row {
    grid-template-columns: 1fr;
    gap: 10px;
    border-radius: var(--wf-radius-lg);
    border-bottom: 1px solid var(--wf-border);
    padding: 14px;
  }

  .request-row:not(:last-child) {
    margin-bottom: 8px;
  }
}
</style>