<script setup lang="ts">
import type { RequestItem } from '~/types'
import { formatDate, formatRelativeTime } from '~/utils/format'
import { getCategoryLabel } from '~/utils/meta'

const props = defineProps<{ request: RequestItem }>()

const href = computed(() => `/requests/${props.request.id}`)

// Устойчивость к отсутствующим/пустым полям
const title = computed(() => props.request.title || 'Без названия')
const number = computed(() => props.request.number || props.request.id || '—')
const description = computed(() => props.request.description || 'Описание отсутствует')
const customerName = computed(() => props.request.customer?.name || 'Не указан')
const updatedAt = computed(() => props.request.updatedAt || props.request.createdAt || '')
const dueDate = computed(() => props.request.dueDate || null)
const categoryLabel = computed(() => {
  if (!props.request.category) return 'Без категории'
  return getCategoryLabel(props.request.category)
})
</script>

<template>
  <NuxtLink :to="href" class="request-card" :aria-label="`Открыть заявку ${number} — ${title}`">
    <div class="request-card__top">
      <span class="request-card__number">{{ number }}</span>
      <RequestStatusBadge :status="request.status" />
    </div>

    <h3 class="request-card__title">{{ title }}</h3>

    <p class="request-card__desc">{{ description }}</p>

    <div class="request-card__meta">
      <RequestPriorityBadge :priority="request.priority" />
      <RequestCategoryBadge :label="categoryLabel" />
    </div>

    <div class="request-card__foot">
      <span class="request-card__author">{{ customerName }}</span>
      <span v-if="updatedAt" class="request-card__updated">{{ formatRelativeTime(updatedAt) }}</span>
    </div>

    <div v-if="dueDate" class="request-card__due">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.3" />
        <path d="M8 4.75V8l2.25 1.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
      </svg>
      {{ formatDate(dueDate) }}
    </div>
  </NuxtLink>
</template>

<style scoped>
.request-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
  color: var(--wf-text);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.request-card:hover {
  border-color: var(--wf-primary);
  box-shadow: var(--wf-shadow-md);
  transform: translateY(-1px);
}

.request-card:focus-visible {
  outline: none;
  box-shadow: var(--wf-focus-ring);
}

.request-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.request-card__number {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--wf-text-muted);
}

.request-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--wf-text);
}

.request-card__desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 13px;
  color: var(--wf-text-secondary);
}

.request-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.request-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--wf-border);
  font-size: 12px;
  color: var(--wf-text-muted);
}

.request-card__author {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.request-card__due {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--wf-text-secondary);
}
</style>