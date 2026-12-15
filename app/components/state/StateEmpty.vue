<script setup lang="ts">
interface Props {
  title?: string
  description?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Ничего не найдено',
  description: 'Попробуйте изменить параметры фильтрации или сбросить фильтры.',
})
</script>

<template>
  <div class="state-card">
    <div class="state-card__icon" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.6" />
        <path d="m15.5 15.5 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    </div>
    <p class="state-card__title">{{ title }}</p>
    <p v-if="description" class="state-card__desc">{{ description }}</p>
    <slot name="action" />
  </div>
</template>

<style scoped>
.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 20px;
  background: var(--wf-surface);
  border: 1px dashed var(--wf-border-strong);
  border-radius: var(--wf-radius-lg);
  text-align: center;
}

.state-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: var(--wf-radius-full);
  background: var(--wf-gray-soft);
  color: var(--wf-text-muted);
}

.state-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--wf-text);
}

.state-card__desc {
  font-size: 13px;
  color: var(--wf-text-secondary);
  max-width: 320px;
}
</style>