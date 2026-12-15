<script setup lang="ts">
interface Props {
  label?: string
  description?: string
}

withDefaults(defineProps<Props>(), {
  label: 'Загрузка…',
  description: '',
})
</script>

<template>
  <div class="state-card" role="status" aria-live="polite">
    <div class="state-card__spinner" aria-hidden="true" />
    <p class="state-card__title">{{ label }}</p>
    <p v-if="description" class="state-card__desc">{{ description }}</p>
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

.state-card__spinner {
  width: 30px;
  height: 30px;
  border: 3px solid var(--wf-primary-soft);
  border-top-color: var(--wf-primary);
  border-radius: 50%;
  animation: wf-spin 0.8s linear infinite;
}

@keyframes wf-spin {
  to {
    transform: rotate(360deg);
  }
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