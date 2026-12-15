<script setup lang="ts">
import type { TimelineEvent } from '~/types'
import { formatDateTime } from '~/utils/format'

defineProps<{ events: TimelineEvent[] }>()

const icons: Record<TimelineEvent['type'], string> = {
  created: '✦',
  status: '◉',
  comment: '💬',
  priority: '⚑',
  assignee: '👤',
}
</script>

<template>
  <ol class="timeline">
    <li v-for="event in events" :key="event.id" class="timeline__item">
      <div class="timeline__marker" aria-hidden="true">{{ icons[event.type] ?? '•' }}</div>
      <div class="timeline__content">
        <div class="timeline__head">
          <span class="timeline__label">{{ event.label }}</span>
          <time class="timeline__time" :datetime="event.createdAt">{{ formatDateTime(event.createdAt) }}</time>
        </div>
        <p class="timeline__desc" :class="{ 'timeline__desc--with-author': event.author }">{{ event.description }}</p>
        <span v-if="event.author" class="timeline__author">{{ event.author }}</span>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}

.timeline__item {
  position: relative;
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 10px;
  padding-bottom: 20px;
}

.timeline__item:last-child {
  padding-bottom: 0;
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: 13px;
  top: 24px;
  bottom: 0;
  width: 1px;
  background: var(--wf-border);
}

.timeline__item:last-child::before {
  display: none;
}

.timeline__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--wf-radius-full);
  background: var(--wf-primary-soft);
  color: var(--wf-primary);
  font-size: 13px;
  z-index: 1;
}

.timeline__content {
  padding-top: 1px;
}

.timeline__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.timeline__label {
  font-size: 14px;
  font-weight: 600;
  color: var(--wf-text);
}

.timeline__time {
  font-size: 12px;
  color: var(--wf-text-muted);
}

.timeline__desc {
  margin-top: 2px;
  font-size: 13px;
  color: var(--wf-text-secondary);
}

.timeline__desc--with-author {
  color: var(--wf-text);
  font-weight: 500;
}

.timeline__author {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--wf-text-muted);
}
</style>