<script setup lang="ts">
import type { RequestStatus } from '~/types'
import { getStatusMeta } from '~/utils/meta'

interface Stat {
  status: RequestStatus
  count: number
}

defineProps<{
  stats: Stat[]
  total: number
}>()
</script>

<template>
  <div class="stats">
    <div v-for="stat in stats" :key="stat.status" class="stat">
      <span class="stat__dot" :style="{ background: `var(--wf-${getStatusMeta(stat.status).tone})` }" aria-hidden="true" />
      <div class="stat__info">
        <span class="stat__count">{{ stat.count }}</span>
        <span class="stat__label">{{ getStatusMeta(stat.status).label }}</span>
      </div>
    </div>
    <div class="stat stat--total">
      <div class="stat__info">
        <span class="stat__count">{{ total }}</span>
        <span class="stat__label">Всего</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 10px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
  box-shadow: var(--wf-shadow-sm);
}

.stat--total {
  background: var(--wf-surface);
}

.stat__dot {
  width: 10px;
  height: 10px;
  border-radius: var(--wf-radius-full);
  flex-shrink: 0;
}

.stat__info {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.stat__count {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.1;
  color: var(--wf-text);
}

.stat__label {
  font-size: 12px;
  color: var(--wf-text-muted);
}
</style>