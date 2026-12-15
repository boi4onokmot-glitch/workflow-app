<script setup lang="ts">
interface Props {
  rows?: number
  variant?: 'card' | 'row'
}

const props = withDefaults(defineProps<Props>(), {
  rows: 6,
  variant: 'card',
})

const count = computed(() => Math.max(1, props.rows))
</script>

<template>
  <div class="skeleton" :class="`skeleton--${variant}`" role="status" aria-live="polite" aria-label="Загрузка данных">
    <div v-for="i in count" :key="i" class="skeleton__item" :class="{ 'skeleton__item--delay': i % 2 === 0 }">
      <div class="skeleton__line skeleton__line--short" />
      <div class="skeleton__line skeleton__line--title" />
      <div class="skeleton__line skeleton__line--text" />
      <div class="skeleton__line skeleton__line--text skeleton__line--w60" />
      <div class="skeleton__row">
        <div class="skeleton__badge" />
        <div class="skeleton__badge skeleton__badge--wide" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.skeleton--row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton--row .skeleton__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
}

.skeleton--row .skeleton__line {
  margin: 0;
  flex: 1;
}

.skeleton__item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  background: var(--wf-surface);
  border: 1px solid var(--wf-border);
  border-radius: var(--wf-radius-lg);
}

.skeleton__line {
  height: 12px;
  border-radius: var(--wf-radius-full);
  background: linear-gradient(90deg, var(--wf-border) 25%, #eef2f8 50%, var(--wf-border) 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.4s ease infinite;
}

.skeleton__item--delay .skeleton__line {
  animation-delay: 0.2s;
}

.skeleton__line--short {
  width: 40%;
  height: 10px;
}

.skeleton__line--title {
  width: 80%;
  height: 15px;
}

.skeleton__line--text {
  width: 100%;
  height: 10px;
}

.skeleton__line--w60 {
  width: 60%;
}

.skeleton__row {
  display: flex;
  gap: 8px;
}

.skeleton__badge {
  width: 64px;
  height: 22px;
  border-radius: var(--wf-radius-full);
  background: var(--wf-border);
  animation: skeleton-pulse 1.4s ease infinite;
}

.skeleton__badge--wide {
  width: 88px;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@keyframes skeleton-pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.55;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton__line,
  .skeleton__badge {
    animation: none;
  }
}
</style>