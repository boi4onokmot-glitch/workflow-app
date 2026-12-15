<script setup lang="ts">
interface Props {
  title?: string
  description?: string
  retryLabel?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Что-то пошло не так',
  description: 'Не удалось загрузить данные. Проверьте соединение и попробуйте снова.',
  retryLabel: 'Повторить',
})

const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="state-card" role="alert">
    <div class="state-card__icon" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 8v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="12" cy="16.5" r="1.2" fill="currentColor" />
        <path d="M10.3 4.5 3.7 16a2 2 0 0 0 1.7 3h13.2a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      </svg>
    </div>
    <p class="state-card__title">{{ title }}</p>
    <p v-if="description" class="state-card__desc">{{ description }}</p>
    <slot name="action">
      <BaseButton size="sm" variant="secondary" @click="emit('retry')">{{ retryLabel }}</BaseButton>
    </slot>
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
  border: 1px dashed var(--wf-red);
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
  background: var(--wf-red-soft);
  color: var(--wf-red);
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