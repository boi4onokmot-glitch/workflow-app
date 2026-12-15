<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
  total: number
  pageSize: number
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{ 'update:page': [value: number] }>()

const pages = computed(() => {
  const total = Math.max(1, props.totalPages)
  const current = Math.min(Math.max(1, props.page), total)
  const result: (number | '…')[] = []
  if (total <= 7) {
    for (let i = 1; i <= total; i++) result.push(i)
    return result
  }
  result.push(1)
  if (current > 3) result.push('…')
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) result.push(i)
  if (current < total - 2) result.push('…')
  result.push(total)
  return result
})

function go(page: number) {
  if (page < 1 || page > props.totalPages || page === props.page) return
  emit('update:page', page)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Пагинация">
    <button
      type="button"
      class="pagination__btn"
      :disabled="disabled || page <= 1"
      aria-label="Предыдущая страница"
      @click="go(page - 1)"
    >
      ‹
    </button>

    <template v-for="(p, idx) in pages" :key="idx">
      <span v-if="p === '…'" class="pagination__dots" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="pagination__btn"
        :class="{ 'pagination__btn--active': p === page }"
        :disabled="disabled || p === page"
        :aria-current="p === page ? 'page' : undefined"
        :aria-label="`Страница ${p}`"
        @click="go(p)"
      >
        {{ p }}
      </button>
    </template>

    <button
      type="button"
      class="pagination__btn"
      :disabled="disabled || page >= totalPages"
      aria-label="Следующая страница"
      @click="go(page + 1)"
    >
      ›
    </button>

    <span class="pagination__summary">
      {{ total }} {{ total % 10 === 1 && total % 100 !== 11 ? 'заявка' : (total % 10 >= 2 && total % 10 <= 4 && (total % 100 < 10 || total % 100 >= 20) ? 'заявки' : 'заявок') }} · стр. {{ page }} из {{ totalPages }}
    </span>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
  padding: 8px 0 4px;
}

.pagination__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 36px;
  padding: 0 8px;
  border: 1px solid var(--wf-border-strong);
  border-radius: var(--wf-radius-md);
  background: var(--wf-surface);
  color: var(--wf-text-secondary);
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.pagination__btn:hover:not(:disabled) {
  background: var(--wf-surface-2);
  border-color: var(--wf-primary);
  color: var(--wf-primary);
}

.pagination__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.pagination__btn--active {
  background: var(--wf-primary);
  border-color: var(--wf-primary);
  color: #fff;
  cursor: default;
}

.pagination__dots {
  color: var(--wf-text-muted);
  padding: 0 2px;
}

.pagination__summary {
  margin-left: 8px;
  font-size: 13px;
  color: var(--wf-text-muted);
}
</style>